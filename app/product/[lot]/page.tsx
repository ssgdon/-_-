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
// 데모 단계에서는 단일 mock 로트만 사전 생성합니다.
export function generateStaticParams(): Params[] {
  return [{ lot: mockProduct.id }];
}

// 사전 생성된 파라미터 외 경로는 404 로 처리(정적 export 호환).
export const dynamicParams = false;

export default function ProductPage({ params }: { params: Params }) {
  // 데모 환경: mock 데이터의 id와 일치하는 경우에만 표시
  if (params.lot !== mockProduct.id) {
    notFound();
  }

  return (
    <div className="relative bg-brand-cream pb-24 animate-fade-in">
      <ProductHeader product={mockProduct} />

      <div className="mt-2 h-px w-full bg-brand-grayLight/40" />

      <RevealOnScroll>
        <FarmSection farm={mockProduct.farm} />
      </RevealOnScroll>

      <div className="px-5">
        <div className="h-px w-full bg-brand-grayLight/40" />
      </div>

      <RevealOnScroll>
        <ProcessingTimeline processing={mockProduct.processing} />
      </RevealOnScroll>

      <RevealOnScroll>
        <SafetyTestSection safety={mockProduct.safetyTest} />
      </RevealOnScroll>

      <RevealOnScroll>
        <ColdChainChart coldChain={mockProduct.coldChain} />
      </RevealOnScroll>

      <div className="px-5">
        <div className="h-px w-full bg-brand-grayLight/40" />
      </div>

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
        <p className="text-[10.5px] text-brand-gray leading-relaxed">
          본 화면의 수치는 데모용 가상 데이터이며, 실제 서비스 런칭 시
          <br />
          백두대간 영농조합법인·KOTITI 시험연구원의 실측 데이터로 연동됩니다.
        </p>
      </div>

      <ScrollTopFab />
      <BottomCTA />
    </div>
  );
}
