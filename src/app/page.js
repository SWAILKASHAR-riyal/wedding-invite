import Invitation from "../components/Invitation";
import { wedding } from "../data/weddingData";

export default function Page() {
  return <Invitation data={wedding} />;
}
