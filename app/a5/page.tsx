"use client";

import { Image } from "@heroui/image";
import { Button } from "@heroui/button";
import { addToast } from "@heroui/toast";

import { title } from "@/components/primitives";
export default function A5Page() {
  const reason1Toast = () => {
    addToast({
      title: "First Reason!",
      description:
        "Ursula operates as a clear, transactional service provider in a world where magic comes at a cost. She makes calculated, Faustian bargains and is actually transparent about her terms.",
      color: "primary",
    });
  };
  const reason2Toast = () => {
    addToast({
      title: "Second Reason!",
      description:
        "Ursula gives Ariel the freedom to pursue her own destiny and desires, which is something her father actively denied her.",
      color: "success",
    });
  };
  const reason3Toast = () => {
    addToast({
      title: "First Reason!",
      description:
        "She acts as a life coach to the poor unfortunate souls of the ocean, giving them a chance to physically alter their bodies and escape societal standards.",
      color: "warning",
    });
  };

  return (
    <><div>
      <h1 className={title()}>A5: Defend the Fictional Villain</h1>
      <Image
        alt="evil ursula"
        src="https://static.wikia.nocookie.net/disneyprincess/images/1/12/Ursula.jpg"
        width={100} />

      <Image
        alt="ursula smiling"
        src="https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/ursula_4.jpg"
        width={100} />

      <div className="flex flex-wrap gap-3">
        <Button
          color="secondary"
          onPress={() => {
            reason1Toast();
          } }
        >
          Reason #1
        </Button>
        <Button
          color="secondary"
          onPress={(hiiiiii) => {
            reason2Toast();
          } }
        >
          Reason #2
        </Button>
        <Button
          color="secondary"
          onPress={() => {
            reason3Toast();
          } }
        >
          Reason #3
        </Button>
      </div>
    </div><Image
        alt="ursula posing"
        src="https://www.themarysue.com/wp-content/uploads/2023/05/Ursula-The-Little-Mermaid-1989.jpg?fit=1200%2C780"
        width={100} /><p>
        <b>
          <i>Introducing Ursula: </i>
        </b>
        She is a octopus-human hybrid, also known as an iconic sea witch from
        Disney&apos;s The Little Mermaid. People view her as a villain because
        she preys on vulnerable merfolk, intentionally sabotages deals to claim
        her victims&apos; souls, and seeks to overthrow King Triton to rule the
        oceans.
      </p></>
  );
}
