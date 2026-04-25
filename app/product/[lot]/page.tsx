import { notFound } from "next/navigation";
import ProductHeader from "@/components/ProductHeader";
import FarmSection from "@/components/FarmSection";
import ProcessingTimeline from "@/components/ProcessingTimeline";
import SafetyTestSection from "@/components/SafetyTestSection";
import ColdChainChart from "@/components/ColdChainChart";
import NutritionGuide from "@/components/NutritionGuide";
import ExpertComment from "@/components/ExpertComment";
import RecipePreview from "@/components/RecipePreview";
import BottomCTA from "@/components/BottomCTA";
import RevealOnScroll from "@/components/RevealOnScroll";
import ScrollTopFab from "@/components/ScrollTopFab";
import { mockProduct } from "@/data/mock-product";

type Params = { lot: string };

// 정적 export(GitHub Pages) 빌드 시 어떤 lot 경로를 사전 생성할지 알려줍니다.
export function generateStaticParams(): Params[] {
  return [{ lot: mockProduct.id }];
}

export const dynamicParams = false;

export default function ProductPage({ params }: { params: Params }) {
  if (params.lot !== mockProduct.id) {
    notFound();
  }

  return (
    <div className="relative overflow-x-hidden bg-white pb-28 animate-fade-in">
      <ProductHeader product={mockProduct} />

      <RevealOnScroll>
        <FarmSection farm={mockProduct.farm} />
      </RevealOnScroll>

      <RevealOnScroll>
        <ProcessingTimeline processing={mockProduct.processing} />
      </RevealOnScroll>

      <RevealOnScroll>
        <SafetyTestSection safety={mockProduct.safetyTest} />
      </RevealOnScroll>

      <RevealOnScroll>
        <ColdChainChart coldChain={mockProduct.coldChain} />
      </RevealOnScroll>

      <RevealOnScroll>
        <NutritionGuide nutrition={mockProduct.nutrition} />
      </RevealOnScroll>

      <RevealOnScroll delay={80}>
        <ExpertComment comment={mockProduct.expertComment} />
      </RevealOnScroll>

      <RevealOnScroll>
        <RecipePreview recipes={mockProduct.recipes} />
      </RevealOnScroll>

      <div className="px-5 pb-8 pt-2 text-center">
        <p className="text-[12px] leading-relaxed text-subtle">
          이 화면의 수치는 데모용 가상 데이터예요. 정식 서비스에선
          <br />
          백두대간 영농조합법인·KOTITI 시험연구원 실측 데이터로 보여드릴게요.
        </p>
      </div>

      <ScrollTopFab />
      <BottomCTA />
    </div>
  );
}
