import Link from "next/link";
import Heading from "@/components/Heading";


export default function HollowKnightPage() {
  return (
    <>
      <ul>
        <li>
          <Link href={'https://www.yasdl.com/305618/%d8%af%d8%a7%d9%86%d9%84%d9%88%d8%af-%d8%a8%d8%a7%d8%b2%db%8c-call-of-duty-modern-warfare-iii-pc.html'}>
            Call Of Duty
          </Link>
        </li>
        <li>
          <Link target="_blank" href={'https://www.yasdl.com/317128/%d8%af%d8%a7%d9%86%d9%84%d9%88%d8%af-%d8%a8%d8%a7%d8%b2%db%8c-korea-il-2-series.html'}>
            Korea
          </Link>
        </li>
        <li>
          <Link target="_blank" href={'https://www.yasdl.com/294011/%d8%af%d8%a7%d9%86%d9%84%d9%88%d8%af-%d8%a8%d8%a7%d8%b2%db%8c-heavy-cargo-the-truck-simulator.html'}>
          Heavy Cargo The Truck Simulator
          </Link>
        </li>
      </ul>
      <Heading>Hollow Knights</Heading>
      <p>Here we list all the HollowKnights.</p>
    </>
  );
}
