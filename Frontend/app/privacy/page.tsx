import LegalDocument from "@/components/ui/LegalDocument";
import { mockPrivacy } from "@/lib/content/mock";

export default function Page() {
  return (
    <LegalDocument
      title={mockPrivacy.title}
      body={mockPrivacy.body}
      effectiveOn={mockPrivacy.effective_on}
    />
  );
}
