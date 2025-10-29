import { useState } from 'react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Banknote, Landmark, PiggyBank, University, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
import type { ExternalAccount, ProfileState } from '@shared/types';
const mockInstitutions = [
  { name: 'Chase Bank', icon: Landmark, account: { institutionName: 'Chase Bank', accountType: 'Checking', balance: 25480 } },
  { name: 'Fidelity Investments', icon: Banknote, account: { institutionName: 'Fidelity Investments', accountType: 'Investment', balance: 310250 } },
  { name: 'Ally Bank', icon: PiggyBank, account: { institutionName: 'Ally Bank', accountType: 'Savings', balance: 82300 } },
  { name: 'Sallie Mae', icon: University, account: { institutionName: 'Sallie Mae', accountType: 'Loan', balance: 45600 } },
];
interface LinkAccountSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccountLinked: () => void;
}
export function LinkAccountSheet({ open, onOpenChange, onAccountLinked }: LinkAccountSheetProps) {
  const [linking, setLinking] = useState<string | null>(null);
  const handleLinkAccount = async (institution: typeof mockInstitutions[0]) => {
    setLinking(institution.name);
    const userId = localStorage.getItem('aura_user_id');
    if (!userId) {
      toast.error('User session not found.');
      setLinking(null);
      return;
    }
    try {
      await api<ProfileState>(`/api/accounts/${userId}`, {
        method: 'POST',
        body: JSON.stringify(institution.account),
      });
      toast.success(`${institution.name} account linked successfully!`);
      onAccountLinked();
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to link account:', error);
      toast.error('Failed to link account. Please try again.');
    } finally {
      setLinking(null);
    }
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Link an External Account</SheetTitle>
          <SheetDescription>
            Connect your accounts to get a complete financial picture. This is a demo and uses mock data.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-4">
          {mockInstitutions.map((inst) => (
            <div key={inst.name} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <inst.icon className="h-8 w-8 text-teal-500" />
                <span className="font-semibold">{inst.name}</span>
              </div>
              <Button
                size="sm"
                onClick={() => handleLinkAccount(inst)}
                disabled={!!linking}
              >
                {linking === inst.name ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Link'
                )}
              </Button>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}