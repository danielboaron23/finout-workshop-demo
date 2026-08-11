import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";function n({entry:e}){return(0,r.jsxs)(`div`,{className:`flex w-[104px] flex-col items-center gap-[8px]`,children:[(0,r.jsx)(`div`,{className:`flex h-[56px] w-[56px] items-center justify-center rounded-md border bg-white`,style:{borderColor:`var(--color-border-light)`},children:(0,r.jsx)(`img`,{src:e.src,alt:e.name,className:`max-h-[32px] max-w-[32px]`})}),(0,r.jsx)(`div`,{className:`w-full break-words text-center text-2xs leading-[14px] text-text-secondary`,style:{fontFamily:`var(--font-geist)`},children:e.name})]})}var r,i,a,o,s,c,l,u;function d(){return(d=e((()=>{r=t(),i={title:`Foundations/Icons`,parameters:{layout:`padded`,docs:{description:{component:`A representative gallery of the project's icon set, grouped by source directory under public/icons. Every icon is a real SVG exported from the Figma file — never hand-drawn (project rule). Colors are baked into the exports, matching the icon color tokens (icon-primary #7b889e, icon-secondary #475467, link #175cd3, brand #429674).`}}}},a=(e,t)=>({src:`/finout-workshop-demo/storybook/icons/${e}/${t}.svg`,name:t,dir:e}),o=[a(`sidebar`,`overview`),a(`sidebar`,`dashboards`),a(`sidebar`,`megabill`),a(`sidebar`,`virtual-tags`),a(`sidebar`,`data-explorer`),a(`sidebar`,`anomalies`),a(`sidebar`,`costguard`),a(`sidebar`,`finops-ai`),a(`sidebar`,`billy`),a(`sidebar`,`financial-plans`),a(`sidebar`,`my-commitments`),a(`sidebar`,`commitments-log`),a(`sidebar`,`governance`),a(`sidebar`,`account`),a(`sidebar`,`settings`),a(`sidebar`,`documentation`),a(`sidebar`,`chevron-down`),a(`topnav`,`house`),a(`topnav`,`external-link`),a(`topnav`,`chevron-down-24`),a(`ui`,`search`),a(`ui`,`plus`),a(`ui`,`folder`),a(`ui`,`folder-menu`),a(`ui`,`chevron-down-16`),a(`ui`,`ellipsis-vertical`),a(`ui`,`arrow-down`),a(`ui`,`finout-fab`),a(`home`,`greeting-sun`),a(`home`,`kpi-tile-dollar`),a(`home`,`pie-chart-01`),a(`home`,`persona-finops`),a(`home`,`anomaly-line`),a(`home`,`badge-arrow-up`),a(`home`,`badge-arrow-down`),a(`anomalies`,`investigate`),a(`anomalies`,`pencil`),a(`anomalies`,`trash`),a(`anomalies`,`comment`),a(`anomalies`,`red-arrow-up`),a(`anomalies`,`finout-fab-24`),a(`megabill`,`calendar-16`),a(`megabill`,`download`),a(`megabill`,`grid`),a(`megabill`,`sparkle`),a(`megabill`,`views-glasses`),a(`megabill`,`chart-column`),a(`megabill`,`chart-line`),a(`megabill`,`list-filter-16`)],s={sidebar:`Sidebar navigation`,topnav:`Top navigation`,ui:`Shared UI controls`,home:`Home screen`,anomalies:`Anomalies screen`,megabill:`MegaBill screen`},c=[`sidebar`,`topnav`,`ui`,`home`,`anomalies`,`megabill`],l={render:()=>(0,r.jsxs)(`div`,{className:`max-w-[960px] font-sans`,style:{fontFamily:`var(--font-sans)`},children:[(0,r.jsx)(`h2`,{className:`text-[18px] font-medium leading-[26px] text-text-primary`,children:`Icon gallery`}),(0,r.jsxs)(`p`,{className:`mt-[2px] max-w-[720px] text-sm text-text-secondary`,children:[`A curated, representative subset of `,(0,r.jsx)(`code`,{children:`public/icons/**`}),`. All icons are real Figma SVG exports — never hand-drawn (project rule). Colors are baked into each export and match the icon color tokens.`]}),c.map(e=>(0,r.jsxs)(`section`,{className:`mt-[24px]`,children:[(0,r.jsxs)(`h3`,{className:`text-sm font-medium text-text-primary`,children:[s[e],` `,(0,r.jsxs)(`span`,{className:`font-normal text-text-tertiary`,style:{fontFamily:`var(--font-geist)`},children:[`public/icons/`,e]})]}),(0,r.jsx)(`div`,{className:`mt-[12px] flex flex-wrap gap-[16px]`,children:o.filter(t=>t.dir===e).map(e=>(0,r.jsx)(n,{entry:e},e.src))})]},e)),(0,r.jsx)(`p`,{className:`mt-[24px] text-xs text-text-tertiary`,children:`Not shown: multi-part exports (e.g. cost-per-entity-p1…p4, reports-p1…p4, resources-p1…p3, info-circle vectors) that are composed inside their components, and per-variant duplicates.`})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-[960px] font-sans" style={{
    fontFamily: "var(--font-sans)"
  }}>
      <h2 className="text-[18px] font-medium leading-[26px] text-text-primary">Icon gallery</h2>
      <p className="mt-[2px] max-w-[720px] text-sm text-text-secondary">
        A curated, representative subset of <code>public/icons/**</code>. All icons are real Figma SVG
        exports — never hand-drawn (project rule). Colors are baked into each export and match the
        icon color tokens.
      </p>
      {GROUP_ORDER.map(dir => <section key={dir} className="mt-[24px]">
          <h3 className="text-sm font-medium text-text-primary">
            {GROUP_LABELS[dir]}{" "}
            <span className="font-normal text-text-tertiary" style={{
          fontFamily: "var(--font-geist)"
        }}>
              public/icons/{dir}
            </span>
          </h3>
          <div className="mt-[12px] flex flex-wrap gap-[16px]">
            {ICONS.filter(i => i.dir === dir).map(entry => <IconTile key={entry.src} entry={entry} />)}
          </div>
        </section>)}
      <p className="mt-[24px] text-xs text-text-tertiary">
        Not shown: multi-part exports (e.g. cost-per-entity-p1…p4, reports-p1…p4, resources-p1…p3,
        info-circle vectors) that are composed inside their components, and per-variant duplicates.
      </p>
    </div>
}`,...l.parameters?.docs?.source}}},u=[`Gallery`]})))()}d();export{l as Gallery,u as __namedExportsOrder,i as default};