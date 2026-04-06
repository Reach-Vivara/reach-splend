const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-peach-100">
      <div className="container mx-auto px-4 max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-primary">
          Who Is REACH Splend For?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          REACH Splend for Home Furnishings Design is built for teams that need to create professional, structured, and high-impact catalogs, presentations, and publishing assets for products and collections.
        </p>

        {/* Brands */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Home furnishings brands and retailers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Brands presenting seasonal collections across upholstery, curtains, bedding, wallpaper, and décor through catalogs and lookbooks.
            </li>
            <li>
              Teams that need consistent, premium layouts for product storytelling and buyer presentations.
            </li>
          </ul>
        </div>

        {/* Manufacturers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Textile mills and furnishing manufacturers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Manufacturers showcasing fabric ranges, constructions, and product variations in structured catalogs.
            </li>
            <li>
              Teams needing clear documentation and presentation formats for buyers and internal communication.
            </li>
          </ul>
        </div>

        {/* Exporters */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Export houses and sourcing companies
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Exporters presenting collections to global buyers with well-designed catalogs, line sheets, and presentations.
            </li>
            <li>
              Teams managing multiple product categories and client-specific documentation efficiently.
            </li>
          </ul>
        </div>

        {/* Designers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Design studios and creative teams
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Studios creating lookbooks, concept boards, and design presentations for clients and brands.
            </li>
            <li>
              Teams needing flexible layout tools to combine visuals, text, and design narratives.
            </li>
          </ul>
        </div>

        {/* Marketing */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Marketing and merchandising teams
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Teams creating campaign materials, brochures, and in-store communication assets.
            </li>
            <li>
              Professionals aligning product data with visual storytelling across digital and print channels.
            </li>
          </ul>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xl font-bold mb-3 text-primary">
            Design institutes and training centres
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Institutes teaching layout design, publishing workflows, and visual communication for the home furnishings industry.
            </li>
            <li>
              Students learning how to create professional catalogs, presentations, and portfolios.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default WhoIsThisFor;