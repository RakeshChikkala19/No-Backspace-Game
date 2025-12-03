import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface RetryDialogProps {
  open: boolean;
  onRetry: () => void;
  onQuit: () => void;
}

const RetryDialog = ({ open, onRetry, onQuit }: RetryDialogProps) => {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="bg-background/95 backdrop-blur-sm border-destructive/50">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-destructive text-glow-pink font-display text-2xl">
            BACKSPACE DETECTED!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            No backspace allowed in word mode! Would you like to retry the current word or quit the game?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel 
            onClick={onQuit}
            className="border-muted-foreground/50 hover:bg-destructive/20 hover:text-destructive"
          >
            Quit Game
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={onRetry}
            className="bg-primary hover:bg-primary/80 text-primary-foreground"
          >
            Retry Word
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RetryDialog;