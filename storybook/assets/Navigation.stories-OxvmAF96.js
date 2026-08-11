import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{t}from"./react-Z7gd5LxR.js";import{o as n}from"./iframe-BNXSiZRh.js";import{n as r,r as i,t as a}from"./Toast-hAr2ux8S.js";import{i as o,n as s,r as c,t as l}from"./PageTitleBar-BMRuH5D8.js";import{n as u,t as d}from"./Tabs-Dm0_YDTe.js";import{n as f,t as p}from"./BackLink-C67MUKp3.js";function m(){let[e,t]=(0,g.useState)(0);return(0,h.jsx)(d,{items:S,activeIndex:e,onTabChange:t})}var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{h=n(),g=t(),o(),s(),u(),f(),r(),_={title:`Organisms/Navigation Bars`,parameters:{layout:`fullscreen`,docs:{description:{component:'The three stacked header bars that top every list screen — Figma nodes 0:75861 (Top nav), 0:75862 (2nd level page title) and 0:75863 (3rd level tabs), each 68px tall on a white surface. TopNav\'s "Share Link" copies the current URL to the clipboard and confirms with a toast, the home icon is a real Next link to `/`, and the bar supports a `compact` variant (home + avatar + chevron only) plus a `left` slot used by the anomaly form for its "Back to Anomalies" link. Tabs are controlled via `activeIndex`/`onTabChange` (active tab gets a 2px #1570ef bottom border and each tab carries a gray Geist counter pill); FullHeader shows the composed three-bar stack exactly as the Virtual Tags screen uses it.'}}}},v={render:()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{}),(0,h.jsx)(a,{})]})},y={render:()=>(0,h.jsx)(c,{compact:!0})},b={render:()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{compact:!0,left:(0,h.jsx)(p,{onClick:()=>i(`Would navigate back to /anomalies`)})}),(0,h.jsx)(a,{})]})},x={render:()=>(0,h.jsx)(l,{title:`Virtual Tags`,linkLabel:`Learn about Virtual Tags`})},S=[{label:`All`,count:73},{label:`Custom Virtual Tags`,count:40},{label:`Finout Virtual Tags`,count:25}],C={render:()=>(0,h.jsx)(m,{})},w={render:()=>(0,h.jsxs)(`div`,{className:`flex flex-col w-full`,children:[(0,h.jsx)(c,{}),(0,h.jsx)(l,{title:`Virtual Tags`,linkLabel:`Learn about Virtual Tags`}),(0,h.jsx)(d,{items:S}),(0,h.jsx)(a,{})]})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <TopNav />
      <Toaster />
    </>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <TopNav compact />
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <TopNav compact left={<BackLink onClick={() => showToast("Would navigate back to /anomalies")} />} />
      <Toaster />
    </>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <PageTitleBar title="Virtual Tags" linkLabel="Learn about Virtual Tags" />
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveTabs />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col w-full">
      <TopNav />
      <PageTitleBar title="Virtual Tags" linkLabel="Learn about Virtual Tags" />
      <Tabs items={TABS} />
      <Toaster />
    </div>
}`,...w.parameters?.docs?.source}}},T=[`TopNavBar`,`TopNavCompact`,`TopNavWithBackLink`,`PageTitle`,`TabsBar`,`FullHeader`]})))()}E();export{w as FullHeader,x as PageTitle,C as TabsBar,v as TopNavBar,y as TopNavCompact,b as TopNavWithBackLink,T as __namedExportsOrder,_ as default};