import PageComponent from "@/views/CustomSoftwarePage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/custom-software");

export default function Page() {
  return <PageComponent />;
}
