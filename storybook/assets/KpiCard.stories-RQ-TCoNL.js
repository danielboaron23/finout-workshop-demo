import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Toast-hAr2ux8S.js";import{a,c as o,i as s,n as c,o as l,s as u,t as d}from"./KpiCard-BW8-x70T.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=t(),o(),n(),p={title:`Molecules/KPI Card`,component:c,parameters:{layout:`padded`,docs:{description:{component:"Top-row KPI widget from the Home dashboard (Figma Home page → `.local_homepage_content` KPI row). White card on `#eaecf0` border with the subtle widget drop shadow; a 50px icon tile, the canonical 18/26 widget title (Helvetica Neue Medium — one shared title size across the whole page), a 12px caption, a 24px bold value with an optional trend delta (green `#027a48` when spend trends down, red `#d92d20` when up), a previous-period line, and a full-width WidgetButton CTA. The CTA navigates via `ctaHref` (Next Link) or falls back to `onCtaClick` — e.g. the CostGuard toast. Five default cards make up the dashboard row, laid out as equal-width grid columns."}}},argTypes:{title:{control:`text`},value:{control:`text`},previous:{control:`text`},cta:{control:`text`},ctaHref:{control:`text`},caption:{control:!1},icon:{control:!1},delta:{control:`object`},onCtaClick:{control:!1},className:{control:!1}},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:340},children:(0,f.jsx)(e,{})})]},m={args:{title:`Monthly cloud spend`,caption:(0,f.jsx)(`span`,{children:`Time frame: Current Month`}),icon:(0,f.jsx)(l,{}),value:`$15,596`,delta:{trend:`down`,value:`7%`},previous:`$16,687 in previous month`,cta:`Investigate in MegaBill`,ctaHref:`/megabill`}},h={args:{title:`Avg. daily spend`,caption:(0,f.jsx)(`span`,{children:`Time frame: Current Month`}),icon:(0,f.jsx)(l,{}),value:`$520`,delta:{trend:`down`,value:`7%`},previous:`$556 in previous month`,cta:`Investigate in MegaBill`,ctaHref:`/megabill`}},g={args:{title:`Projected monthly spend`,caption:(0,f.jsx)(`span`,{children:`Projection Period: Current Month`}),icon:(0,f.jsx)(a,{}),value:`$356,387`,delta:{trend:`up`,value:`3%`},previous:`$345,695 in previous month`,cta:`Investigate in MegaBill`,ctaHref:`/megabill`}},_={args:{title:`Monthly potential savings`,caption:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{children:`Time resolution: `}),(0,f.jsx)(`span`,{className:`bg-canvas flex items-center px-[6px] rounded-[8px]`,children:(0,f.jsx)(`span`,{className:`font-medium text-text-primary`,children:`Monthly`})}),(0,f.jsx)(d,{})]}),icon:(0,f.jsx)(u,{}),value:`$26,802`,cta:`Go to CostGuard`,onCtaClick:()=>r(`CostGuard is next in the workshop 😉`)},render:e=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{...e}),(0,f.jsx)(i,{})]})},v={args:{title:`Anomalies`,caption:(0,f.jsx)(`span`,{children:`Time frame: Last 7 Days`}),icon:(0,f.jsx)(s,{}),value:`7`,cta:`Go to Anomalies`,ctaHref:`/anomalies`}},y={parameters:{docs:{description:{story:`Playground story — tweak title, value, delta, previous, and CTA via Controls to compose a new KPI without touching code.`}}},args:{title:`Custom KPI`,caption:(0,f.jsx)(`span`,{children:`Time frame: Last 30 Days`}),icon:(0,f.jsx)(l,{}),value:`$1,234`,delta:{trend:`up`,value:`12%`},previous:`$1,102 in previous period`,cta:`Investigate`,ctaHref:`/megabill`}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Monthly cloud spend",
    caption: <span>Time frame: Current Month</span>,
    icon: <KpiTileDollar />,
    value: "$15,596",
    delta: {
      trend: "down",
      value: "7%"
    },
    previous: "$16,687 in previous month",
    cta: "Investigate in MegaBill",
    ctaHref: "/megabill"
  }
}`,...m.parameters?.docs?.source},description:{story:`Default card 1 — dollar tile, downward (green) 7% delta, MegaBill CTA.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Avg. daily spend",
    caption: <span>Time frame: Current Month</span>,
    icon: <KpiTileDollar />,
    value: "$520",
    delta: {
      trend: "down",
      value: "7%"
    },
    previous: "$556 in previous month",
    cta: "Investigate in MegaBill",
    ctaHref: "/megabill"
  }
}`,...h.parameters?.docs?.source},description:{story:`Default card 2 — same anatomy at daily granularity.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Projected monthly spend",
    caption: <span>Projection Period: Current Month</span>,
    icon: <KpiTileChartLine />,
    value: "$356,387",
    delta: {
      trend: "up",
      value: "3%"
    },
    previous: "$345,695 in previous month",
    cta: "Investigate in MegaBill",
    ctaHref: "/megabill"
  }
}`,...g.parameters?.docs?.source},description:{story:`Default card 3 — chart-line tile and an upward (red) delta: projected spend rising 3%.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Monthly potential savings",
    caption: <>
        <span>Time resolution: </span>
        <span className="bg-canvas flex items-center px-[6px] rounded-[8px]">
          <span className="font-medium text-text-primary">Monthly</span>
        </span>
        <InfoIcon16 />
      </>,
    icon: <KpiTileWavyCheck />,
    value: "$26,802",
    cta: "Go to CostGuard",
    onCtaClick: () => showToast("CostGuard is next in the workshop 😉")
  },
  render: args => <>
      <KpiCard {...args} />
      <Toaster />
    </>
}`,..._.parameters?.docs?.source},description:{story:`Default card 4 — rich caption (Monthly pill + info icon), no delta, toast CTA (click it!).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Anomalies",
    caption: <span>Time frame: Last 7 Days</span>,
    icon: <KpiTileAnomaly />,
    value: "7",
    cta: "Go to Anomalies",
    ctaHref: "/anomalies"
  }
}`,...v.parameters?.docs?.source},description:{story:`Default card 5 — plain count value (no currency, no delta), Anomalies CTA.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Playground story — tweak title, value, delta, previous, and CTA via Controls to compose a new KPI without touching code."
      }
    }
  },
  args: {
    title: "Custom KPI",
    caption: <span>Time frame: Last 30 Days</span>,
    icon: <KpiTileDollar />,
    value: "$1,234",
    delta: {
      trend: "up",
      value: "12%"
    },
    previous: "$1,102 in previous period",
    cta: "Investigate",
    ctaHref: "/megabill"
  }
}`,...y.parameters?.docs?.source}}},b=[`MonthlyCloudSpend`,`AvgDailySpend`,`ProjectedMonthlySpend`,`MonthlyPotentialSavings`,`Anomalies`,`CustomCard`]})))()}x();export{v as Anomalies,h as AvgDailySpend,y as CustomCard,m as MonthlyCloudSpend,_ as MonthlyPotentialSavings,g as ProjectedMonthlySpend,b as __namedExportsOrder,p as default};