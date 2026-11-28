import type { MDXComponents } from "mdx/types";
import { Separator } from "@/components/ui/separator";
import {
  Blockquote,
  Bold,
  Code,
  H1,
  H2,
  H3,
  H4,
  Link,
  List,
  OrderedList,
  P,
  Pre,
} from "@/components/ui/typography";
import { InputPassword } from "../examples/input-password";
import { PricingForm as PricingFormJustDom } from "../examples/pricing-form/pricing-form-just-dom";
import { PricingForm as PricingFormJustDomWithCard } from "../examples/pricing-form/pricing-form-just-dom-and-card";
import { PricingForm as PricingFormJustDomWithCardWithRHF } from "../examples/pricing-form/pricing-form-just-dom-and-card-rhf";
import { RadioGroup } from "../examples/pricing-form/radio-group";
import { RadioGroupItem } from "../examples/pricing-form/radio-group-item";
import { TextSkeleton } from "../examples/text-skeleton";
import { TextSkeletonExample } from "../examples/text-skeleton-example";
import { ElementShowcase } from "./element-showcase";

export const mdxComponents: MDXComponents = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  ul: List,
  ol: OrderedList,
  blockquote: Blockquote,
  code: Code,
  pre: Pre,
  strong: Bold,
  a: Link,
  hr: () => <Separator className="my-8" />,
  ElementShowcase,
  TextSkeleton,
  TextSkeletonExample,
  InputPassword,
  PricingFormJustDom,
  PricingFormJustDomWithCard,
  PricingFormJustDomWithCardWithRHF,
  RadioGroup,
  RadioGroupItem,
};
