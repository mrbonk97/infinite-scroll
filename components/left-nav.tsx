export function LeftNav() {
  return (
    <aside className="border-r bg-rose-50 p-4 text-sidebar-foreground lg:sticky lg:top-0 lg:h-screen lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:p-8">
      <div className="p-4 font-medium bg-rose-200 rounded">
        무스(무한스크롤)
      </div>
      <section className="mt-8">
        <h4 className="text-sm text-sidebar-primary/80">메뉴 그룹 01.</h4>
        <ul className="mt-2 p-2 space-y-2 text-sm border-l">
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴1.1.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴1.2.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴1.3.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴1.4.
          </li>
        </ul>
      </section>
      <section className="mt-4">
        <h4 className="text-sm text-sidebar-primary/80">메뉴 그룹 02.</h4>
        <ul className="mt-2 p-2 space-y-2 text-sm border-l">
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴2.1.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴2.2.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴2.3.
          </li>
          <li className="p-2 hover:bg-rose-100 hover:text-sidebar-accent-foreground rounded cursor-pointer">
            메뉴2.4.
          </li>
        </ul>
      </section>
    </aside>
  );
}
