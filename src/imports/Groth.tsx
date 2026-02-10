import svgPaths from "./svg-imvbolf7bk";
import imgImageResearch from "../assets/b9244c4cb8554dd30fba2d495e00798b4d0b0bf8.png";
import imgHoneycombPattern from "../assets/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgRectangle from "../assets/eade9bc5fd80a08eaf575d89b4dc0cece08ba994.png";
import imgImageCatskillsResidence from "../assets/007d4d935ab072e0db3d3c253ac834869b7efd8b.png";
import imgImageChebeagueIslandRetreat from "../assets/0b7f033fb21dd8ee9e26a8255b80ba7c0205ccf4.png";
import imgImageApartamentoEnricGranados from "../assets/45b9b1b24c663760eb122b2644334d3335460585.png";
import imgImageCorners from "../assets/3ab3a234ca51bd8dbd6e88fd5b85caca7260e46d.png";
import imgImageErnestos from "../assets/72612002f046e97b88e23920aec812848ba588bb.png";
import imgImageDonna from "../assets/5c9ebaa47c213e58a47c10f0cb38c4f5a5ca3d6e.png";

function Container1() {
  return <div className="absolute bg-black left-[24px] size-[16px] top-[24px]" data-name="Container" />;
}

function Heading1() {
  return (
    <div className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold h-[48px] leading-[24px] left-[24px] text-[#1a1a1a] text-[24px] top-[56px] tracking-[-0.6px] w-[271px]" data-name="Heading 2">
      <p className="absolute left-0 top-[2px]">Research</p>
      <p className="absolute left-0 top-[26px]">{`& Design`}</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[129px] left-0 top-0 w-[319px]" data-name="Container">
      <Container1 />
      <Heading1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[45.5px] left-0 opacity-90 top-0 w-[256px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[22.75px] left-0 not-italic text-[#1a1a1a] text-[14px] top-px w-[253px] whitespace-pre-wrap">{`The studio actively engages in Research & Development in Materials.`}</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[58.5px] left-0 opacity-75 top-[61.5px] w-[256px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[12px] top-0 w-[249px] whitespace-pre-wrap">From bio-plastics to regenerative clay bricks, we are obsessed with sustainability and future-proofing our construction methods.</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[91.8px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M3.5 3.5H8.5V8.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 8.5L8.5 3.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute h-[16px] left-0 top-[141px] w-[103.797px]" data-name="Link">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.6px] uppercase">Read Paper</p>
      <Icon />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[160px] left-[24px] top-[24px] w-[256px]" data-name="Container">
      <Paragraph />
      <Paragraph1 />
      <Link />
    </div>
  );
}

function ImageResearch() {
  return (
    <div className="h-[341.328px] opacity-80 relative shrink-0 w-full" data-name="Image (Research)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageResearch} />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.1)] content-stretch flex flex-col h-[341.328px] items-start left-[24px] overflow-clip top-[208px] w-[256px]" data-name="Container">
      <ImageResearch />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute h-[543px] left-0 overflow-clip top-[449px] w-[319px]" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function HoneycombPattern() {
  return (
    <div className="absolute left-[9px] opacity-50 overflow-clip size-[269px] top-[9px]" data-name="HoneycombPattern">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHoneycombPattern} />
      <div className="absolute inset-[-0.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 270.345 270.345">
          <path d={svgPaths.p1f023e00} id="Vector" stroke="var(--stroke-0, #4A2010)" strokeWidth="1.345" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[269px] top-1/2" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle} />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[58.5px] opacity-80 relative shrink-0 w-[72.578px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Consolas:Bold',sans-serif] leading-[19.5px] not-italic relative size-full text-[#ffcfba] text-[12px] text-center">
        <p className="-translate-x-1/2 absolute left-[36.39px] top-[-1px]">MATERIAL</p>
        <p className="-translate-x-1/2 absolute left-[36.5px] top-[18.5px]">EXPLORATION</p>
        <p className="-translate-x-1/2 absolute left-[36.69px] top-[38px]">LAB 004</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-px pr-[0.016px] size-[285px] top-px" data-name="Container">
      <Paragraph2 />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[287px] relative shrink-0 w-full" data-name="Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <HoneycombPattern />
        <Container7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#b5522a] content-stretch flex flex-col h-[320px] items-start left-0 pb-px pt-[16px] px-[16px] top-[129px] w-[319px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container6 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-[#c65d32] border-[rgba(0,0,0,0.1)] border-l border-solid h-[1047px] left-[1229px] overflow-clip top-0 w-[320px]" data-name="Sidebar">
      <Container />
      <Container2 />
      <Container5 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[33px] items-start left-[451.33px] top-[-1px] w-[23.984px]" data-name="Text">
      <p className="font-['Inter:Black',sans-serif] font-black leading-[32px] not-italic relative shrink-0 text-[#1a1a1a] text-[24px] tracking-[-8px]">TM</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[128px] left-0 top-0 w-[475.313px]" data-name="Heading 1">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[128px] left-0 not-italic text-[#1a1a1a] text-[160px] top-[-16px] tracking-[-8px]">Groth</p>
      <Text />
    </div>
  );
}

function CubeDiagram() {
  return (
    <div className="h-full w-full relative shrink-0" data-name="CubeDiagram">
      <svg
        className="size-full"
        viewBox="0 0 271 271"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask id="path-1-inside-1_10_2883" fill="white">
          <path d="M47.3464 0L270.093 47.3464L222.747 270.093L2.10342e-05 222.747L47.3464 0Z" />
        </mask>
        <path
          d="M47.3464 0L47.5543 -0.978148L46.5761 -1.18606L46.3682 -0.207912L47.3464 0ZM270.093 47.3464L271.072 47.5543L271.28 46.5761L270.301 46.3682L270.093 47.3464ZM222.747 270.093L222.539 271.072L223.517 271.28L223.725 270.301L222.747 270.093ZM2.10342e-05 222.747L-0.978127 222.539L-1.18604 223.517L-0.207891 223.725L2.10342e-05 222.747ZM47.3464 0L47.1385 0.978148L269.886 48.3245L270.093 47.3464L270.301 46.3682L47.5543 -0.978148L47.3464 0ZM270.093 47.3464L269.115 47.1384L221.769 269.886L222.747 270.093L223.725 270.301L271.072 47.5543L270.093 47.3464ZM222.747 270.093L222.955 269.115L0.207933 221.769L2.10342e-05 222.747L-0.207891 223.725L222.539 271.072L222.747 270.093ZM2.10342e-05 222.747L0.978169 222.955L48.3245 0.207912L47.3464 0L46.3682 -0.207912L-0.978127 222.539L2.10342e-05 222.747Z"
          fill="black"
          fillOpacity="0.2"
          mask="url(#path-1-inside-1_10_2883)"
        />
        <path
          d="M146.735 80.056L195.882 119.24L182.245 183.396L121.41 199.203L72.2636 160.019L85.9003 95.8627L146.735 80.056Z"
          stroke="black"
          strokeWidth="2.81096"
        />
        <path
          d="M146.735 80.056L135.047 135.047L182.245 183.396"
          stroke="black"
          strokeWidth="2.81096"
        />
        <path
          d="M135.047 135.047L85.9003 95.8627"
          stroke="black"
          strokeWidth="2.81096"
        />
        <path
          d="M131.151 153.377C141.274 155.529 151.225 149.066 153.377 138.943C155.529 128.819 149.066 118.868 138.943 116.716C128.819 114.565 118.868 121.027 116.717 131.151C114.565 141.274 121.027 151.225 131.151 153.377Z"
          stroke="black"
          strokeWidth="2.81096"
          strokeDasharray="3.75 3.75"
        />
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px pt-[20.163px] px-[20.163px] relative size-[227.723px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none" />
      <CubeDiagram />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute h-[192px] left-[48px] top-[96px] w-[1133px]" data-name="Container">
      <Heading />
      <div className="absolute flex items-center justify-center left-[875.79px] size-[270.093px] top-[-17.86px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "616" } as React.CSSProperties}>
        <div className="flex-none rotate-12">
          <Container11 />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return <div className="absolute h-[22px] left-0 top-[5px] w-[54.438px]" data-name="Text" />;
}

function Paragraph3() {
  return (
    <div className="absolute h-[97.5px] left-[48px] top-[336px] w-[576px]" data-name="Paragraph">
      <Text1 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[0] left-0 not-italic text-[#1a1a1a] text-[20px] top-0 w-[576px] whitespace-pre-wrap">
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[32.5px]">{`Groth `}</span>
        <span className="leading-[32.5px]">is an architectural and product design studio specializing in consciously designed environments for businesses, nonprofits, and people.</span>
      </p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-white border-[rgba(0,0,0,0.1)] border-b border-solid h-[482.5px] left-0 top-[48px] w-[1229px]" data-name="Container">
      <Container10 />
      <Paragraph3 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[48px] left-0 top-0 w-[192.797px]" data-name="Heading 2">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[48px] left-0 text-[48px] text-black top-[4px] tracking-[-1.2px]">Projects</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[16px] left-[961.45px] top-[28px] w-[171.547px]" data-name="Text">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[16px] left-0 not-italic text-[12px] text-black top-0 uppercase">© SELECTED WORKS 2023-2024</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <Heading2 />
      <Text2 />
    </div>
  );
}

function CubeDiagram1() {
  return (
    <div className="h-[128px] overflow-clip relative shrink-0 w-full" data-name="CubeDiagram">
      <div className="absolute inset-[20%_20%_15%_20%]" data-name="Vector">
        <div className="absolute inset-[-1.29%_-1.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.72 85.3466">
            <path d={svgPaths.p2dcaf700} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[30%] left-1/2 right-[20%] top-[20%]" data-name="Vector">
        <div className="absolute inset-[0_-1.39%_-1.25%_-2.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.8925 64.7988">
            <path d="M0.96 0V38.4L39.36 64" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[20%] right-1/2 top-[35%]" data-name="Vector">
        <div className="absolute inset-[-4.47%_-1.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.2586 20.9173">
            <path d={svgPaths.p342ba800} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[40%]" data-name="Vector">
        <div className="absolute inset-[-3.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.52 27.52">
            <path d={svgPaths.p330ae500} id="Vector" stroke="var(--stroke-0, black)" strokeDasharray="2.56 2.56" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="opacity-50 relative shrink-0 size-[128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <CubeDiagram1 />
      </div>
    </div>
  );
}

function Text3() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text4() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[77.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">RESIDENTIAL</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text3 />
      <Text4 />
    </div>
  );
}

function Paragraph4() {
  return <div className="absolute h-[91px] left-0 opacity-80 top-[84px] w-[384px]" data-name="Paragraph" />;
}

function Heading3() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px]">Catskills Residence</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="h-[19px] relative shrink-0 w-[110.281px]" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start left-0 top-[23px] w-[448px]">
      <Heading3 />
      <p className="font-['Inter:Light',sans-serif] font-light leading-[22.75px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] w-[372px] whitespace-pre-wrap">An 1850s farmhouse thoughtfully transformed into a design-forward, energy efficient, and ecosystem-positive retreat in the heart of the Catskills. Featuring custom built-ins and healthy materials. Launching Spring 2024.</p>
      <Link1 />
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] h-[210px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container18 />
        <Paragraph4 />
        <Frame />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex h-[210px] items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container17 />
    </div>
  );
}

function ImageCatskillsResidence() {
  return (
    <div className="h-[849.75px] relative shrink-0 w-full" data-name="Image (Catskills Residence)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageCatskillsResidence} />
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-[#d0cebf] content-stretch flex flex-col h-[849.75px] items-start overflow-clip relative rounded-[3.6px] shrink-0 w-full" data-name="Container">
      <ImageCatskillsResidence />
    </div>
  );
}

function Container20() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1083.75px] items-start relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Container19 />
      <Container20 />
    </div>
  );
}

function Container23() {
  return <div className="opacity-50 shrink-0 size-[128px]" data-name="Container" />;
}

function Text5() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text6() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[77.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">RESIDENTIAL</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text5 />
      <Text6 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[90px] left-0 top-[23px] w-[448px]" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px] w-[328px] whitespace-pre-wrap">Chebeague Island Retreat</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[68.25px] left-0 opacity-80 top-[129px] w-[384px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[22.75px] left-0 not-italic text-[#1a1a1a] text-[14px] top-px w-[373px] whitespace-pre-wrap">A reimagining of a 1960s cabin set on a secluded island bay in coastal Maine. A celebration of light and raw timber textures.</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute border-b border-black border-solid h-[19px] left-0 top-[213.25px] w-[110.281px]" data-name="Link">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon2 />
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[1_0_0] h-[232.25px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container25 />
        <Heading4 />
        <Paragraph5 />
        <Link2 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex h-[232.25px] items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function ImageChebeagueIslandRetreat() {
  return (
    <div className="h-[849.75px] relative shrink-0 w-full" data-name="Image (Chebeague Island Retreat)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageChebeagueIslandRetreat} />
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#d0cebf] content-stretch flex flex-col h-[849.75px] items-start overflow-clip relative rounded-[3.6px] shrink-0 w-full" data-name="Container">
      <ImageChebeagueIslandRetreat />
    </div>
  );
}

function Container27() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1106px] items-start relative shrink-0 w-full" data-name="Container">
      <Container22 />
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container30() {
  return <div className="opacity-50 shrink-0 size-[128px]" data-name="Container" />;
}

function Text7() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text8() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[55.781px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">INTERIOR</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text7 />
      <Text8 />
    </div>
  );
}

function Paragraph6() {
  return <div className="absolute h-[68.25px] left-0 opacity-80 top-[129px] w-[384px]" data-name="Paragraph" />;
}

function Heading5() {
  return (
    <div className="h-[90px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px] w-[357px] whitespace-pre-wrap">Apartamento Enric Granados</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="h-[19px] relative shrink-0 w-[110.281px]" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start left-0 top-[23px] w-[448px]">
      <Heading5 />
      <p className="font-['Inter:Light',sans-serif] font-light leading-[22.75px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] w-[384px] whitespace-pre-wrap">{`Elevated design meets a young family's dynamic lifestyle in this historic Barcelona flat renovation. Updated with respect to historic details alongside modern lines. Completed fall 2023.`}</p>
      <Link3 />
    </div>
  );
}

function Container31() {
  return (
    <div className="flex-[1_0_0] h-[232.25px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container32 />
        <Paragraph6 />
        <Frame1 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex h-[232.25px] items-end justify-between left-0 top-0 w-[1133px]" data-name="Container">
      <Container30 />
      <Container31 />
    </div>
  );
}

function ImageApartamentoEnricGranados() {
  return (
    <div className="h-[597.328px] relative shrink-0 w-full" data-name="Image (Apartamento Enric Granados)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageApartamentoEnricGranados} />
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute bg-[#d0cebf] content-stretch flex flex-col h-[597px] items-start left-0 overflow-clip rounded-[3.6px] top-[256.75px] w-[1133px]" data-name="Container">
      <ImageApartamentoEnricGranados />
    </div>
  );
}

function Container34() {
  return <div className="absolute bg-[rgba(0,0,0,0.1)] h-px left-0 top-[900.58px] w-[1133px]" data-name="Container" />;
}

function Container28() {
  return (
    <div className="h-[853.578px] relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Container33 />
      <Container34 />
    </div>
  );
}

function IsoRoomDiagram() {
  return (
    <div className="h-[128px] overflow-clip relative shrink-0 w-full" data-name="IsoRoomDiagram">
      <div className="absolute inset-[10%_10%_70%_10%]" data-name="Vector">
        <div className="absolute inset-[-4.19%_-0.42%_-3.35%_-0.42%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.259 27.532">
            <path d={svgPaths.p11ecec0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[30%_10%_10%_10%]" data-name="Vector">
        <div className="absolute inset-[-2.02%_-0.94%_-1.4%_-0.94%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104.32 79.4266">
            <path d={svgPaths.p8694e00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[10%] left-1/2 right-1/2 top-1/2" data-name="Vector">
        <div className="absolute inset-[0_-0.96px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.92 51.2">
            <path d="M0.96 0V51.2" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-1/2 right-[10%] top-[30%]" data-name="Vector">
        <div className="absolute inset-[-3.35%_-0.84%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52.0586 27.3173">
            <path d={svgPaths.p3bc09f00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute flex inset-[51.32%_37.51%_26.43%_37.94%] items-center justify-center">
        <div className="-rotate-26 flex-none h-[19.2px] w-[25.6px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-5%_-3.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.52 21.12">
                <path d={svgPaths.p313e9cf2} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="opacity-50 relative shrink-0 size-[128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <IsoRoomDiagram />
      </div>
    </div>
  );
}

function Text9() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text10() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[56.453px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">PRODUCT</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text9 />
      <Text10 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[45px] left-0 top-[23px] w-[448px]" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px]">Corners</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="absolute h-[91px] left-0 opacity-80 top-[84px] w-[384px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[22.75px] left-0 not-italic text-[#1a1a1a] text-[14px] top-px w-[376px] whitespace-pre-wrap">A thoughtful line of all-natural materials, modular design, and unexpected movement. Made to come together in a harmonious whole. First released at Design Week in Lake Como.</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute border-b border-black border-solid h-[19px] left-0 top-[191px] w-[110.281px]" data-name="Link">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon4 />
    </div>
  );
}

function Container38() {
  return (
    <div className="flex-[1_0_0] h-[210px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container39 />
        <Heading6 />
        <Paragraph7 />
        <Link4 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex h-[210px] items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container37 />
      <Container38 />
    </div>
  );
}

function ImageCorners() {
  return (
    <div className="h-[849.75px] relative shrink-0 w-full" data-name="Image (Corners)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageCorners} />
    </div>
  );
}

function Container40() {
  return (
    <div className="bg-[#d0cebf] content-stretch flex flex-col h-[849.75px] items-start overflow-clip relative rounded-[3.6px] shrink-0 w-full" data-name="Container">
      <ImageCorners />
    </div>
  );
}

function Container41() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1083.75px] items-start relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Container40 />
      <Container41 />
    </div>
  );
}

function PlanDiagram() {
  return (
    <div className="h-[128px] overflow-clip relative shrink-0 w-full" data-name="PlanDiagram">
      <div className="absolute inset-[20%_20%_40%_20%]" data-name="Vector">
        <div className="absolute inset-[-1.88%_-1.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.72 53.12">
            <path d={svgPaths.p20943800} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[40%_60%_40%_20%]" data-name="Vector">
        <div className="absolute inset-[-3.75%_-3.75%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.56 26.56">
            <path d="M0 0.96H25.6V26.56" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[20%_20%_60%_60%]" data-name="Vector">
        <div className="absolute inset-[0_0_-3.75%_-3.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.56 26.56">
            <path d="M0.96 0V25.6H26.56" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[30%_60%_60%_30%]" data-name="Vector">
        <div className="absolute inset-[-7.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.72 14.72">
            <path d={svgPaths.p16b9a900} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[30%_30%_60%_60%]" data-name="Vector">
        <div className="absolute inset-[-7.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.72 14.72">
            <path d={svgPaths.p16b9a900} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[10%] left-[30%] right-1/2 top-[70%]" data-name="Vector">
        <div className="absolute inset-[-3.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.52 27.52">
            <path d={svgPaths.p2fbcb6c0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70%_20%_10%_60%]" data-name="Vector">
        <div className="absolute inset-[-3.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.52 27.52">
            <path d={svgPaths.p2fbcb6c0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="opacity-50 relative shrink-0 size-[128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <PlanDiagram />
      </div>
    </div>
  );
}

function Text11() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text12() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[76.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">HOSPITALITY</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text11 />
      <Text12 />
    </div>
  );
}

function Paragraph8() {
  return <div className="absolute h-[45.5px] left-0 opacity-80 top-[84px] w-[384px]" data-name="Paragraph" />;
}

function Heading7() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px]">{`Ernesto's`}</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link5() {
  return (
    <div className="h-[19px] relative shrink-0 w-[110.281px]" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon5 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-0 top-[23px] w-[448px]">
      <Heading7 />
      <p className="font-['Inter:Light',sans-serif] font-light leading-[22.75px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] w-[377px] whitespace-pre-wrap">An intimate space channeling an irreverent kitchen through a Basque lens, featuring custom lighting throughout.</p>
      <Link5 />
    </div>
  );
}

function Container45() {
  return (
    <div className="flex-[1_0_0] h-[164.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container46 />
        <Paragraph8 />
        <Frame2 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex h-[164.5px] items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container44 />
      <Container45 />
    </div>
  );
}

function ImageErnestos() {
  return (
    <div className="h-[849.75px] relative shrink-0 w-full" data-name="Image (Ernesto\'s)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageErnestos} />
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#d0cebf] content-stretch flex flex-col h-[849.75px] items-start overflow-clip relative rounded-[3.6px] shrink-0 w-full" data-name="Container">
      <ImageErnestos />
    </div>
  );
}

function Container48() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1038.25px] items-start relative shrink-0 w-full" data-name="Container">
      <Container43 />
      <Container47 />
      <Container48 />
    </div>
  );
}

function AbstractLines() {
  return (
    <div className="h-[128px] overflow-clip relative shrink-0 w-full" data-name="AbstractLines">
      <div className="absolute bottom-1/2 left-[10%] right-[10%] top-[10%]" data-name="Vector">
        <div className="absolute inset-[-0.84%_-0.84%_-1.87%_-0.84%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104.117 52.5893">
            <path d={svgPaths.p134befe0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[30%_10%]" data-name="Vector">
        <div className="absolute inset-[-0.84%_-0.84%_-1.87%_-0.84%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104.117 52.5893">
            <path d={svgPaths.p134befe0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[10%] left-[10%] right-[10%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.84%_-0.84%_-1.87%_-0.84%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104.117 52.5893">
            <path d={svgPaths.p134befe0} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.92" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="opacity-50 relative shrink-0 size-[128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <AbstractLines />
      </div>
    </div>
  );
}

function Text13() {
  return <div className="bg-black rounded-[33554400px] shrink-0 size-[8px]" data-name="Text" />;
}

function Text14() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[76.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">HOSPITALITY</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[15px] items-center left-0 top-0 w-[448px]" data-name="Container">
      <Text13 />
      <Text14 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Playfair_Display:Bold',sans-serif] font-bold leading-[45px] left-0 text-[#1a1a1a] text-[36px] top-[4px]">Donna</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[45.5px] opacity-80 relative shrink-0 w-[384px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[22.75px] left-0 not-italic text-[#1a1a1a] text-[14px] top-px w-[381px] whitespace-pre-wrap">{`A new West Village Kebab & Cocktail bar, inspired by forward thinking art movements of the 20th century.`}</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-[98.28px] size-[12px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M2.5 6H9.5" id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 2.5L9.5 6L6 9.5" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Link6() {
  return (
    <div className="h-[19px] relative shrink-0 w-[110.281px]" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#1a1a1a] text-[12px] top-px tracking-[0.3px] uppercase">View Project</p>
      <Icon6 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 top-[23px] w-[448px]">
      <Heading8 />
      <Paragraph9 />
      <Link6 />
    </div>
  );
}

function Container52() {
  return (
    <div className="flex-[1_0_0] h-[164.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container53 />
        <Frame3 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex h-[164.5px] items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container51 />
      <Container52 />
    </div>
  );
}

function ImageDonna() {
  return (
    <div className="h-[849.75px] relative shrink-0 w-full" data-name="Image (Donna)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageDonna} />
    </div>
  );
}

function Container54() {
  return (
    <div className="bg-[#d0cebf] content-stretch flex flex-col h-[849.75px] items-start overflow-clip relative rounded-[3.6px] shrink-0 w-full" data-name="Container">
      <ImageDonna />
    </div>
  );
}

function Container55() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[1038.25px] items-start relative shrink-0 w-full" data-name="Container">
      <Container50 />
      <Container54 />
      <Container55 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[96px] h-[6683.578px] items-start relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Container21 />
      <Container28 />
      <Container35 />
      <Container42 />
      <Container49 />
    </div>
  );
}

function ProjectSection() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] h-[6876.578px] items-start left-0 px-[48px] top-[578.5px] w-[1229px]" data-name="ProjectSection">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[60px] left-0 top-0 w-[510.5px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[60px] left-0 not-italic text-[#eae8dc] text-[60px] top-[-7px] tracking-[-3px]">Groth</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute h-[45.5px] left-0 opacity-70 top-[84px] w-[448px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-0 not-italic text-[#eae8dc] text-[14px] top-px w-[429px] whitespace-pre-wrap">An architectural and product design studio specializing in consciously designed environments for businesses, nonprofits, and people.</p>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute h-[136px] left-0 top-0 w-[510.5px]" data-name="Container">
      <Heading9 />
      <Paragraph10 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="h-[16px] opacity-50 relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#eae8dc] text-[12px] top-px tracking-[1.2px] uppercase">Studio</p>
    </div>
  );
}

function Link7() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[50.578px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">Projects</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link7 />
    </div>
  );
}

function Link8() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[36.594px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">About</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link8 />
    </div>
  );
}

function Link9() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[59.922px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">Research</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link9 />
    </div>
  );
}

function Link10() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[48.25px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">Contact</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link10 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[104px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[136px] items-start left-[558.5px] top-0 w-[231.25px]" data-name="Container">
      <Heading10 />
      <List />
    </div>
  );
}

function Heading11() {
  return (
    <div className="h-[16px] opacity-50 relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#eae8dc] text-[12px] top-px tracking-[1.2px] uppercase">Social</p>
    </div>
  );
}

function Link11() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[62.25px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">Instagram</p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link11 />
    </div>
  );
}

function Link12() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[52.938px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">LinkedIn</p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link12 />
    </div>
  );
}

function Link13() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[2px] w-[55.25px]" data-name="Link">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#eae8dc] text-[14px]">Pinterest</p>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link13 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[76px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem4 />
      <ListItem5 />
      <ListItem6 />
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[136px] items-start left-[837.75px] top-0 w-[231.25px]" data-name="Container">
      <Heading11 />
      <List1 />
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[185px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(234,232,220,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Container57 />
      <Container58 />
      <Container59 />
    </div>
  );
}

function Text15() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#eae8dc] text-[10px] top-px tracking-[1px] uppercase">© 2024 Groth Design Studio</p>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[15px] relative shrink-0 w-[96.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#eae8dc] text-[10px] top-px tracking-[1px] uppercase">Privacy Policy</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[15px] relative shrink-0 w-[307.406px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-start relative size-full">
        <Text15 />
        <Text16 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Icon">
          <path d={svgPaths.p516d7f0} id="Vector" stroke="var(--stroke-0, #EAE8DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pa7be00} id="Vector_2" stroke="var(--stroke-0, #EAE8DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d="M24 44V24" id="Vector_3" stroke="var(--stroke-0, #EAE8DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex h-[48px] items-end justify-between opacity-40 relative shrink-0 w-full" data-name="Container">
      <Container61 />
      <Icon7 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#59584c] content-stretch flex flex-col gap-[48px] h-[441px] items-start left-0 pt-[80px] px-[80px] top-[7535px] w-[1548px]" data-name="Footer">
      <Container56 />
      <Container60 />
    </div>
  );
}

function Link14() {
  return (
    <div className="h-[15px] relative shrink-0 w-[61.906px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">Projects</p>
      </div>
    </div>
  );
}

function Link15() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">Research</p>
      </div>
    </div>
  );
}

function Link16() {
  return (
    <div className="h-[15px] relative shrink-0 w-[34px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">News</p>
      </div>
    </div>
  );
}

function Link17() {
  return (
    <div className="h-[15px] relative shrink-0 w-[55.141px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">Contact</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[15px] opacity-60 relative shrink-0 w-[263.172px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Link14 />
        <Link15 />
        <Link16 />
        <Link17 />
      </div>
    </div>
  );
}

function Container64() {
  return <div className="bg-black opacity-62 rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text17() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[#1a1a1a] text-[10px] top-px tracking-[1px] uppercase">NYC / 10:42 AM</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[15px] relative shrink-0 w-[102.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
        <Container64 />
        <Text17 />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex h-[48px] items-center justify-between left-0 pb-px px-[48px] top-0 w-[1229px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container62 />
      <Container63 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[7976px] left-0 overflow-clip top-0 w-[1548px]" data-name="Container">
      <Container9 />
      <ProjectSection />
      <Footer />
      <Header />
    </div>
  );
}

export default function Groth() {
  return (
    <div className="bg-[#edece1] relative size-full" data-name="Groth">
      <Sidebar />
      <Container8 />
    </div>
  );
}