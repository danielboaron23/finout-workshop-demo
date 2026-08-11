import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Toast-hAr2ux8S.js";import{a,i as o,n as s,r as c,s as l,t as u}from"./ProductCard-DanjdOE4.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{d=t(),l(),n(),f={title:`Molecules/Product Card`,component:s,parameters:{layout:`padded`,docs:{description:{component:"Product shortcut card from the Home dashboard, mapped to Figma **Frame 1000005014** (1652×230): Financial Plans / Virtual Tags / Dashboards / Cost Centers. Anatomy: a product icon in a 50px light-blue `#eff8ff` tile, the shared 18/26 widget title with a 14px count line, a 14px `#475467` description, and a full-width WidgetButton CTA (`ctaHref` for navigation, `onCtaClick` for toasts). The row lays four cards out as equal-width `minmax(280px,1fr)` grid columns per the page-wide card rule."}}},argTypes:{title:{control:`text`},count:{control:`text`},description:{control:`text`},cta:{control:`text`},ctaHref:{control:`text`},icon:{control:!1},onCtaClick:{control:!1},className:{control:!1}}},p={args:{icon:(0,d.jsx)(a,{}),title:`Virtual Tags`,count:`50 Tags`,description:`Unify cloud cost management with Finout’s dynamic Virtual Tags`,cta:`Go to Virtual Tags`,ctaHref:`/virtual-tags`},decorators:[e=>(0,d.jsx)(`div`,{style:{maxWidth:400},children:(0,d.jsx)(e,{})})]},m={args:{icon:(0,d.jsx)(o,{}),title:`Financial Plans`,count:`0 Plans`,description:`Plan annual cloud budgets and control costs with Finout`,cta:`Go to Financial Plans`,onCtaClick:()=>r(`Opening Financial Plans…`)},render:e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{...e}),(0,d.jsx)(i,{})]}),decorators:[e=>(0,d.jsx)(`div`,{style:{maxWidth:400},children:(0,d.jsx)(e,{})})]},h={parameters:{layout:`fullscreen`,docs:{description:{story:"The full dashboard row (`ProductCardsRow` with `DEFAULT_PRODUCT_CARDS`): equal-width cards that fill the row at any viewport, wrapping below 280px per card. Some CTAs navigate, others toast."}}},args:{...u[0]},render:()=>(0,d.jsxs)(`div`,{className:`p-[24px]`,children:[(0,d.jsx)(c,{cards:u}),(0,d.jsx)(i,{})]})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <ProductIconTag />,
    title: "Virtual Tags",
    count: "50 Tags",
    description: "Unify cloud cost management with Finout’s dynamic Virtual Tags",
    cta: "Go to Virtual Tags",
    ctaHref: "/virtual-tags"
  },
  decorators: [Story => <div style={{
    maxWidth: 400
  }}>
        <Story />
      </div>]
}`,...p.parameters?.docs?.source},description:{story:"Single card with a navigation CTA (`ctaHref` → /virtual-tags).",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <ProductIconPieChart />,
    title: "Financial Plans",
    count: "0 Plans",
    description: "Plan annual cloud budgets and control costs with Finout",
    cta: "Go to Financial Plans",
    onCtaClick: () => showToast("Opening Financial Plans…")
  },
  render: args => <>
      <ProductCard {...args} />
      <Toaster />
    </>,
  decorators: [Story => <div style={{
    maxWidth: 400
  }}>
        <Story />
      </div>]
}`,...m.parameters?.docs?.source},description:{story:"CTA without `ctaHref` — `onCtaClick` fires a toast (click it!).",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "The full dashboard row (\`ProductCardsRow\` with \`DEFAULT_PRODUCT_CARDS\`): equal-width cards that fill the row at any viewport, wrapping below 280px per card. Some CTAs navigate, others toast."
      }
    }
  },
  args: {
    ...DEFAULT_PRODUCT_CARDS[0]
  },
  render: () => <div className="p-[24px]">
      <ProductCardsRow cards={DEFAULT_PRODUCT_CARDS} />
      <Toaster />
    </div>
}`,...h.parameters?.docs?.source}}},g=[`SingleCard`,`WithToastCta`,`FourCardRow`]})))()}_();export{h as FourCardRow,p as SingleCard,m as WithToastCta,g as __namedExportsOrder,f as default};