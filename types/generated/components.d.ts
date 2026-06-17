import type { Schema, Struct } from '@strapi/strapi';

export interface BlockSectionAboutUs extends Struct.ComponentSchema {
  collectionName: 'components_block_section_aboutuses';
  info: {
    displayName: 'sectionAboutUs';
    icon: 'bulletList';
  };
  attributes: {
    about_img: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    background_color: Schema.Attribute.Enumeration<
      ['dark', 'light', 'grey', 'white']
    >;
    button: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.String;
    heading_title: Schema.Attribute.String;
    muti_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    sub_title: Schema.Attribute.String;
  };
}

export interface BlockSectionBanner extends Struct.ComponentSchema {
  collectionName: 'components_block_section_banners';
  info: {
    displayName: 'sectionBanner';
    icon: 'eye';
  };
  attributes: {
    heading_title: Schema.Attribute.Component<'shared.heading', true>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface BlockSectionClientSay extends Struct.ComponentSchema {
  collectionName: 'components_block_section_client_says';
  info: {
    displayName: 'sectionClientSay';
    icon: 'brush';
  };
  attributes: {
    sub_title: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface BlockSectionCollections extends Struct.ComponentSchema {
  collectionName: 'components_block_section_collections';
  info: {
    displayName: 'sectionCollections';
    icon: 'apps';
  };
  attributes: {
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
  };
}

export interface BlockSectionCtaBanner extends Struct.ComponentSchema {
  collectionName: 'components_block_section_cta_banners';
  info: {
    displayName: 'sectionCTABanner';
    icon: 'apps';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', true>;
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
  };
}

export interface BlockSectionFeatured extends Struct.ComponentSchema {
  collectionName: 'components_block_section_featureds';
  info: {
    displayName: 'sectionPortfolio';
    icon: 'command';
  };
  attributes: {
    portfolios: Schema.Attribute.Relation<
      'oneToMany',
      'api::portfolio.portfolio'
    >;
    title: Schema.Attribute.String;
  };
}

export interface BlockSectionFeaturedBanner extends Struct.ComponentSchema {
  collectionName: 'components_block_section_featured_banners';
  info: {
    displayName: 'sectionFeaturedBanner';
    icon: 'chartBubble';
  };
  attributes: {
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface BlockSectionGallery extends Struct.ComponentSchema {
  collectionName: 'components_block_section_galleries';
  info: {
    displayName: 'sectionGallery';
    icon: 'chartBubble';
  };
  attributes: {
    gallery: Schema.Attribute.Component<'shared.gallery-item', false>;
    title: Schema.Attribute.String;
  };
}

export interface BlockSectionHeroAbout extends Struct.ComponentSchema {
  collectionName: 'components_block_section_hero_abouts';
  info: {
    displayName: 'sectionHeroAbout';
    icon: 'command';
  };
  attributes: {
    about_img_right: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
  };
}

export interface BlockSectionHeroBanner extends Struct.ComponentSchema {
  collectionName: 'components_block_section_hero_banners';
  info: {
    displayName: 'sectionHeroBanner';
    icon: 'bulletList';
  };
  attributes: {
    background_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    button: Schema.Attribute.Component<'shared.button', true>;
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    img_hero: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface BlockSectionModule extends Struct.ComponentSchema {
  collectionName: 'components_block_section_modules';
  info: {
    displayName: 'sectionModule';
    icon: 'cog';
  };
  attributes: {
    background_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    button: Schema.Attribute.Component<'shared.button', true>;
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
  };
}

export interface BlockSectionShowcase extends Struct.ComponentSchema {
  collectionName: 'components_block_section_showcases';
  info: {
    displayName: 'sectionShowcase';
    icon: 'crown';
  };
  attributes: {
    bottom_left_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    bottom_right_text: Schema.Attribute.String;
    center_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    center_title: Schema.Attribute.String;
    top_left_infor: Schema.Attribute.Component<'shared.material-info', false>;
    top_right_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface BlockSectionSubscribe extends Struct.ComponentSchema {
  collectionName: 'components_block_section_subscribes';
  info: {
    displayName: 'sectionSubscribe';
    icon: 'envelop';
  };
  attributes: {
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    newsletter: Schema.Attribute.Component<'shared.newsletter', false>;
  };
}

export interface BlockSectionSurfaceAbout extends Struct.ComponentSchema {
  collectionName: 'components_block_section_surface_abouts';
  info: {
    displayName: 'sectionSurfaceAbout';
    icon: 'cast';
  };
  attributes: {
    background_color: Schema.Attribute.Enumeration<
      ['dark ', 'light', 'grey', 'white']
    >;
    button: Schema.Attribute.Component<'shared.button', false>;
    heading_title: Schema.Attribute.Component<'shared.heading', false>;
    surface_img: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'button';
  };
  attributes: {
    btn_link: Schema.Attribute.String;
    btn_text: Schema.Attribute.String;
    target: Schema.Attribute.Boolean;
    variant: Schema.Attribute.Enumeration<
      ['primary', 'secondary', 'outline', 'arrow']
    >;
  };
}

export interface SharedFeaturedItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_featured_items';
  info: {
    displayName: 'featured_item';
    icon: 'chartCircle';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedFooter extends Struct.ComponentSchema {
  collectionName: 'components_shared_footers';
  info: {
    displayName: 'footer';
    icon: 'server';
  };
  attributes: {
    copyright_text: Schema.Attribute.String;
    logo_text: Schema.Attribute.String;
    menu_links: Schema.Attribute.Component<'shared.menu-item', true>;
    social_item: Schema.Attribute.Component<'shared.social-links', true>;
  };
}

export interface SharedGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_gallery_items';
  info: {
    displayName: 'gallery_item';
    icon: 'landscape';
  };
  attributes: {
    column: Schema.Attribute.Enumeration<
      ['col-lg-3', 'col-lg-4', 'col-lg-6', 'col-lg-8', 'col-lg-12']
    >;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface SharedHeader extends Struct.ComponentSchema {
  collectionName: 'components_shared_headers';
  info: {
    displayName: 'header';
    icon: 'dashboard';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logo_text: Schema.Attribute.String;
    menu: Schema.Attribute.Component<'shared.menu-item', true>;
  };
}

export interface SharedHeading extends Struct.ComponentSchema {
  collectionName: 'components_shared_headings';
  info: {
    displayName: 'heading';
    icon: 'brush';
  };
  attributes: {
    description: Schema.Attribute.String;
    layout: Schema.Attribute.Enumeration<['left', 'right', 'center']>;
    style: Schema.Attribute.Enumeration<['white', 'black']>;
    sub_title: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedMaterialInfo extends Struct.ComponentSchema {
  collectionName: 'components_shared_material_infos';
  info: {
    displayName: 'material_info';
    icon: 'dashboard';
  };
  attributes: {
    description: Schema.Attribute.String;
    number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedMenu extends Struct.ComponentSchema {
  collectionName: 'components_shared_menus';
  info: {
    displayName: 'menu_list';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.String;
    name_menu: Schema.Attribute.String;
    price: Schema.Attribute.String;
  };
}

export interface SharedMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_menu_items';
  info: {
    displayName: 'menu-item';
    icon: 'cog';
  };
  attributes: {
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedNewsletter extends Struct.ComponentSchema {
  collectionName: 'components_shared_newsletters';
  info: {
    displayName: 'newsletter';
    icon: 'envelop';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    success_message: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedPortfolio extends Struct.ComponentSchema {
  collectionName: 'components_shared_portfolios';
  info: {
    displayName: 'portfolio';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'command';
  };
  attributes: {
    canonical_url: Schema.Attribute.String;
    meta_description: Schema.Attribute.String;
    meta_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    meta_keywords: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    noindex: Schema.Attribute.Boolean;
  };
}

export interface SharedSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'social_links';
    icon: 'cog';
  };
  attributes: {
    links: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'block.section-about-us': BlockSectionAboutUs;
      'block.section-banner': BlockSectionBanner;
      'block.section-client-say': BlockSectionClientSay;
      'block.section-collections': BlockSectionCollections;
      'block.section-cta-banner': BlockSectionCtaBanner;
      'block.section-featured': BlockSectionFeatured;
      'block.section-featured-banner': BlockSectionFeaturedBanner;
      'block.section-gallery': BlockSectionGallery;
      'block.section-hero-about': BlockSectionHeroAbout;
      'block.section-hero-banner': BlockSectionHeroBanner;
      'block.section-module': BlockSectionModule;
      'block.section-showcase': BlockSectionShowcase;
      'block.section-subscribe': BlockSectionSubscribe;
      'block.section-surface-about': BlockSectionSurfaceAbout;
      'shared.button': SharedButton;
      'shared.featured-item': SharedFeaturedItem;
      'shared.footer': SharedFooter;
      'shared.gallery-item': SharedGalleryItem;
      'shared.header': SharedHeader;
      'shared.heading': SharedHeading;
      'shared.material-info': SharedMaterialInfo;
      'shared.menu': SharedMenu;
      'shared.menu-item': SharedMenuItem;
      'shared.newsletter': SharedNewsletter;
      'shared.portfolio': SharedPortfolio;
      'shared.seo': SharedSeo;
      'shared.social-links': SharedSocialLinks;
    }
  }
}
