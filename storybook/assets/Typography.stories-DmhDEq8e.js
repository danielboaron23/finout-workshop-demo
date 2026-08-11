import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{a as n,n as r,o as i}from"./tokens-aFL2ZCKM.js";function a({className:e,size:t,lineHeight:n,usage:r}){return(0,o.jsxs)(`div`,{className:`flex items-baseline gap-[24px] border-b py-[16px]`,style:{borderColor:`var(--color-border-lighter)`},children:[(0,o.jsxs)(`div`,{className:`w-[176px] shrink-0`,children:[(0,o.jsxs)(`div`,{className:`text-sm font-medium text-text-primary`,style:{fontFamily:`var(--font-geist)`},children:[e,` · `,parseInt(t),`/`,parseInt(n)]}),(0,o.jsx)(`div`,{className:`mt-[2px] text-xs leading-[16px] text-text-tertiary`,children:r})]}),(0,o.jsx)(`div`,{className:`min-w-0 text-text-primary`,style:{fontSize:t,lineHeight:n,fontFamily:`var(--font-sans)`},children:c})]})}var o,s,c,l,u,d,f;function p(){return(p=e((()=>{o=t(),r(),s={title:`Foundations/Typography`,parameters:{layout:`padded`,docs:{description:{component:`The Finout type scale (text-2xs through text-xl, each a size/line-height pair from @theme) and the three font families: Helvetica Neue for headings/body/buttons, Inter for sidebar navigation, and Geist for inputs, counters and badges. Also documents the project rule that every widget title on a page shares one 18px/26px style.`}}}},c=`Monthly cloud spend $15,596`,l=[{label:`Helvetica Neue`,varName:`--font-sans`,stack:`var(--font-sans)`,usedFor:`Default UI font — headings, body copy, buttons, table cells`},{label:`Inter`,varName:`--font-inter`,stack:`var(--font-inter)`,usedFor:`Sidebar navigation labels only`},{label:`Geist`,varName:`--font-geist`,stack:`var(--font-geist)`,usedFor:`Inputs, counters and badges — anywhere digits must align cleanly`}],u={name:`Type Scale`,render:()=>(0,o.jsxs)(`div`,{className:`max-w-[880px] font-sans`,style:{fontFamily:`var(--font-sans)`},children:[(0,o.jsx)(`h2`,{className:`text-[18px] font-medium leading-[26px] text-text-primary`,children:`Type scale`}),(0,o.jsxs)(`p`,{className:`mt-[2px] text-sm text-text-secondary`,children:[`Five steps, each a paired size/line-height token in `,(0,o.jsx)(`code`,{children:`@theme`}),`. Body typeface is Helvetica Neue.`]}),(0,o.jsx)(`div`,{className:`mt-[8px]`,children:n.map(e=>(0,o.jsx)(a,{...e},e.name))}),(0,o.jsxs)(`div`,{className:`mt-[24px] rounded-xl border p-[24px]`,style:{borderColor:`var(--color-border-light)`,background:`var(--color-surface-primary)`},children:[(0,o.jsx)(`div`,{className:`text-2xs font-medium uppercase tracking-[0.06em] text-text-tertiary`,children:`Project rule — widget titles`}),(0,o.jsx)(`div`,{className:i.className+` mt-[8px]`,children:`Monthly potential savings`}),(0,o.jsxs)(`p`,{className:`mt-[8px] text-sm text-text-secondary`,children:[`Every widget/card title on a page uses one shared style —`,` `,(0,o.jsxs)(`strong`,{children:[parseInt(i.size),`/`,parseInt(i.lineHeight),` medium`]}),` `,`(`,(0,o.jsx)(`code`,{children:i.className}),`) — sized so the longest title on the page fits one line inside an equal-width card. Never wrap a title and never shrink one title below its siblings; if a longer title arrives, lower the shared size for the whole page.`]})]})]})},d={name:`Font Families`,render:()=>(0,o.jsxs)(`div`,{className:`max-w-[880px] font-sans`,style:{fontFamily:`var(--font-sans)`},children:[(0,o.jsx)(`h2`,{className:`text-[18px] font-medium leading-[26px] text-text-primary`,children:`Font families`}),(0,o.jsxs)(`p`,{className:`mt-[2px] text-sm text-text-secondary`,children:[`Three families, each with a fixed role. All are loaded via `,(0,o.jsx)(`code`,{children:`next/font`}),` in`,` `,(0,o.jsx)(`code`,{children:`src/app/layout.tsx`}),` and `,(0,o.jsx)(`code`,{children:`.storybook/preview.tsx`}),`.`]}),(0,o.jsx)(`div`,{className:`mt-[16px] flex flex-col gap-[16px]`,children:l.map(e=>(0,o.jsxs)(`div`,{className:`rounded-xl border p-[24px]`,style:{borderColor:`var(--color-border-light)`,background:`var(--color-surface-primary)`},children:[(0,o.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-x-[12px]`,children:[(0,o.jsx)(`div`,{className:`text-sm font-medium text-text-primary`,children:e.label}),(0,o.jsx)(`div`,{className:`text-xs text-text-tertiary`,style:{fontFamily:`var(--font-geist)`},children:e.varName})]}),(0,o.jsx)(`div`,{className:`mt-[8px] text-[20px] leading-[28px] text-text-primary`,style:{fontFamily:e.stack},children:c}),(0,o.jsx)(`div`,{className:`mt-[4px] text-sm text-text-secondary`,style:{fontFamily:e.stack},children:`ABCDEFGHIJKLM abcdefghijklm 0123456789 $%&`}),(0,o.jsx)(`div`,{className:`mt-[8px] text-xs leading-[16px] text-text-tertiary`,children:e.usedFor})]},e.varName))})]})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Type Scale",
  render: () => <div className="max-w-[880px] font-sans" style={{
    fontFamily: "var(--font-sans)"
  }}>
      <h2 className="text-[18px] font-medium leading-[26px] text-text-primary">Type scale</h2>
      <p className="mt-[2px] text-sm text-text-secondary">
        Five steps, each a paired size/line-height token in <code>@theme</code>. Body typeface is
        Helvetica Neue.
      </p>
      <div className="mt-[8px]">
        {typeScale.map(entry => <ScaleRow key={entry.name} {...entry} />)}
      </div>

      {/* Widget title rule */}
      <div className="mt-[24px] rounded-xl border p-[24px]" style={{
      borderColor: "var(--color-border-light)",
      background: "var(--color-surface-primary)"
    }}>
        <div className="text-2xs font-medium uppercase tracking-[0.06em] text-text-tertiary">
          Project rule — widget titles
        </div>
        <div className={widgetTitleRule.className + " mt-[8px]"}>Monthly potential savings</div>
        <p className="mt-[8px] text-sm text-text-secondary">
          Every widget/card title on a page uses one shared style —{" "}
          <strong>
            {parseInt(widgetTitleRule.size)}/{parseInt(widgetTitleRule.lineHeight)} medium
          </strong>{" "}
          (<code>{widgetTitleRule.className}</code>) — sized so the longest title on the page fits one
          line inside an equal-width card. Never wrap a title and never shrink one title below its
          siblings; if a longer title arrives, lower the shared size for the whole page.
        </p>
      </div>
    </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Font Families",
  render: () => <div className="max-w-[880px] font-sans" style={{
    fontFamily: "var(--font-sans)"
  }}>
      <h2 className="text-[18px] font-medium leading-[26px] text-text-primary">Font families</h2>
      <p className="mt-[2px] text-sm text-text-secondary">
        Three families, each with a fixed role. All are loaded via <code>next/font</code> in{" "}
        <code>src/app/layout.tsx</code> and <code>.storybook/preview.tsx</code>.
      </p>
      <div className="mt-[16px] flex flex-col gap-[16px]">
        {FONT_USAGE.map(font => <div key={font.varName} className="rounded-xl border p-[24px]" style={{
        borderColor: "var(--color-border-light)",
        background: "var(--color-surface-primary)"
      }}>
            <div className="flex flex-wrap items-baseline gap-x-[12px]">
              <div className="text-sm font-medium text-text-primary">{font.label}</div>
              <div className="text-xs text-text-tertiary" style={{
            fontFamily: "var(--font-geist)"
          }}>
                {font.varName}
              </div>
            </div>
            <div className="mt-[8px] text-[20px] leading-[28px] text-text-primary" style={{
          fontFamily: font.stack
        }}>
              {SAMPLE}
            </div>
            <div className="mt-[4px] text-sm text-text-secondary" style={{
          fontFamily: font.stack
        }}>
              ABCDEFGHIJKLM abcdefghijklm 0123456789 $%&
            </div>
            <div className="mt-[8px] text-xs leading-[16px] text-text-tertiary">{font.usedFor}</div>
          </div>)}
      </div>
    </div>
}`,...d.parameters?.docs?.source}}},f=[`TypeScale`,`FontFamilies`]})))()}p();export{d as FontFamilies,u as TypeScale,f as __namedExportsOrder,s as default};