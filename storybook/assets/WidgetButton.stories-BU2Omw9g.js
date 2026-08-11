import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Toast-hAr2ux8S.js";import{o as a,s as o}from"./ProductCard-DanjdOE4.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{s=t(),o(),n(),c={title:`Atoms/Widget Button`,component:a,parameters:{layout:`padded`,docs:{description:{component:"The full-width CTA at the bottom of every home-dashboard widget, mapped to the Figma widget button: white fill, `#d0d5dd` border, 8px radius, subtle 1px shadow, and an Inter Semi Bold (`font-inter`) 14/20 label in `#344054`. Unlike the presentational Button atom it is actionable: pass `href` to render a Next.js `<Link>` with identical chrome (the KPI cards' `ctaHref` pattern), or `onClick` for in-place actions such as toasts. Used by KpiCard, ProductCard, and ProjectionCard."}}},argTypes:{children:{control:`text`},href:{control:`text`},onClick:{control:!1},className:{control:!1}},args:{children:`Go to Dashboards`},decorators:[e=>(0,s.jsx)(`div`,{style:{width:260},children:(0,s.jsx)(e,{})})]},l={},u={args:{children:`Go to Virtual Tags`,href:`/virtual-tags`}},d={parameters:{docs:{description:{story:"Without `href`, `onClick` handles the action — here firing the demo toast used by dashboard CTAs whose product areas are out of the workshop's scope."}}},render:()=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{onClick:()=>r(`Opening Dashboards…`),children:`Go to Dashboards`}),(0,s.jsx)(i,{})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source},description:{story:`Plain button chrome — fills its container's width.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Go to Virtual Tags",
    href: "/virtual-tags"
  }
}`,...u.parameters?.docs?.source},description:{story:"With `href` it renders a Next.js Link with the exact same chrome.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Without \`href\`, \`onClick\` handles the action — here firing the demo toast used by dashboard CTAs whose product areas are out of the workshop's scope."
      }
    }
  },
  render: () => <>
      <WidgetButton onClick={() => showToast("Opening Dashboards…")}>Go to Dashboards</WidgetButton>
      <Toaster />
    </>
}`,...d.parameters?.docs?.source}}},f=[`Default`,`AsLink`,`OnClickToast`]})))()}p();export{u as AsLink,l as Default,d as OnClickToast,f as __namedExportsOrder,c as default};