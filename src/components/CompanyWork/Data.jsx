export const featuredRetailers = [
  ['dinettedepot', 'Dinette Depot', 'Custom dining furniture, with separate paths to tables, chairs and stools.'],
  ['abcdiscountappliances', 'ABC Discount Appliances', 'A buying guide for first-time shoppers alongside shortcuts to appliance categories.'],
  ['bedtimemattressandmore', 'Bedtime Mattress & More', 'Three ways to narrow a mattress search by size, comfort or brand.'],
  ['billmans', 'Billmans', 'One storefront for appliances, flooring, furniture and the local hardware store.'],
  ['sydsofkeene', 'Syd’s Carpet and Snooze Room', 'Flooring and bedding share the main menu with furniture and accessories.'],
  ['buzzyshomefurnishings', 'Buzzy’s Home Furnishings', 'Room-by-room shopping with appointment booking and delivery details close at hand.']
].map(([domain, name, caption]) => ({
  id: domain, name, caption,
  url: 'https://www.' + domain + '.com/',
  image: '/work/retail/' + domain + '.jpg'
}));

export const merchantsData = [
  { id: 1, name: 'NW Gallery Furniture', url: 'https://www.nwgalleryfurniture.com/', image: 'https://image.thum.io/get/width/600/https://www.nwgalleryfurniture.com/' },
  { id: 2, name: "Abernathy's Complete Home Furnishings", url: 'https://www.abernathysfurniture.com/', image: 'https://image.thum.io/get/width/600/https://www.abernathysfurniture.com/' },
  { id: 3, name: 'Robert Miller & Son Furniture', url: 'https://www.robertmillerandson.com/', image: 'https://image.thum.io/get/width/600/https://www.robertmillerandson.com/' },
  { id: 4, name: "King & Bunny's Appliances", url: 'https://www.kingandbunnys.com/', image: 'https://image.thum.io/get/width/600/https://www.kingandbunnys.com/' },
  { id: 5, name: 'Ayers Furniture', url: 'https://www.ayersfurniture.com/', image: 'https://image.thum.io/get/width/600/https://www.ayersfurniture.com/' },
  { id: 6, name: 'Appliance Liquidators', url: 'https://www.applianceliquidators.com/', image: 'https://image.thum.io/get/width/600/https://www.applianceliquidators.com/' },
  { id: 7, name: 'Factory Mattress Outlet', url: 'https://www.factorymattressusa.com/', image: 'https://image.thum.io/get/width/600/https://www.factorymattressusa.com/' },
  { id: 8, name: 'Premier Appliance', url: 'https://www.premierappliancejc.com/', image: 'https://image.thum.io/get/width/600/https://www.premierappliancejc.com/' },
  { id: 9, name: 'Lorenz Appliance', url: 'https://www.lorenzappliance.com/', image: 'https://image.thum.io/get/width/600/https://www.lorenzappliance.com/' },
  { id: 10, name: 'Grebes Online', url: 'https://www.grebesonline.com/', image: 'https://image.thum.io/get/width/600/https://www.grebesonline.com/' },
  { id: 11, name: 'Mattress Plus and Furniture GA', url: 'https://www.mattressplusga.com/', image: 'https://image.thum.io/get/width/600/https://www.mattressplusga.com/' },
  { id: 12, name: 'Sleep Shopee and Furniture Gallery', url: 'https://myhutchinsonfurniture.com/', image: 'https://image.thum.io/get/width/600/https://myhutchinsonfurniture.com/' },
  { id: 13, name: 'Boomtown Furniture', url: 'https://boomtownfurniture.net/', image: 'https://image.thum.io/get/width/600/https://boomtownfurniture.net/' },
  { id: 14, name: 'Sleep on It', url: 'https://sleeponit.com/', image: 'https://image.thum.io/get/width/600/https://sleeponit.com/' },
  { id: 15, name: 'G & H Appliance', url: 'https://www.gandhappliance.com/', image: 'https://image.thum.io/get/width/600/https://www.gandhappliance.com/' },
  { id: 16, name: 'Fergus Home and Hardware', url: 'https://www.fergushh.com/', image: 'https://image.thum.io/get/width/600/https://www.fergushh.com/' },
  { id: 17, name: "Lucy's Appliance", url: 'https://lucysappliances.com/', image: 'https://image.thum.io/get/width/600/https://lucysappliances.com/' },
  { id: 18, name: 'Household Appliance', url: 'https://www.householdmqt.com/', image: 'https://image.thum.io/get/width/600/https://www.householdmqt.com/' },
  { id: 19, name: 'Sleepy Hollow Furniture', url: 'https://www.sleepyhollowfurniture.com/', image: 'https://image.thum.io/get/width/600/https://www.sleepyhollowfurniture.com/' },
  { id: 20, name: "Today's Bed", url: 'http://todaysbed.com.nmg-platform.com/', image: 'https://image.thum.io/get/width/600/http://todaysbed.com.nmg-platform.com/' },
  { id: 21, name: "Sparrow's Home Furnishings", url: 'https://www.sparrowshomefurnishings.com/', image: 'https://image.thum.io/get/width/600/https://www.sparrowshomefurnishings.com/' },
  { id: 22, name: "Stevenson's Ace Hardware", url: 'https://www.shopstevensons.com/', image: 'https://image.thum.io/get/width/600/https://www.shopstevensons.com/' },
  { id: 23, name: 'Furniture & Mattress Clearance Center', url: 'https://www.clearancehutch.com/', image: 'https://image.thum.io/get/width/600/https://www.clearancehutch.com/' },
  { id: 24, name: "Poletski's Appliance Center", url: 'https://www.poletskis.com/', image: 'https://image.thum.io/get/width/600/https://www.poletskis.com/' },
  { id: 25, name: 'Mattress Land and Furniture', url: 'https://www.mattresslandaz.com/', image: 'https://image.thum.io/get/width/600/https://www.mattresslandaz.com/' },
  { id: 26, name: "Arwood's Furniture & Mattress", url: 'https://www.arwoodssleep.com/', image: 'https://image.thum.io/get/width/600/https://www.arwoodssleep.com/' },
  { id: 27, name: 'Graugnard Furniture & Appliance', url: 'https://www.graugnard.com/', image: 'https://image.thum.io/get/width/600/https://www.graugnard.com/' },
  { id: 28, name: "Frank's Appliance", url: 'https://www.franksappliance.com/', image: 'https://image.thum.io/get/width/600/https://www.franksappliance.com/' },
  { id: 29, name: 'Granite True Value', url: 'https://www.granitetruevalue.com/', image: 'https://image.thum.io/get/width/600/https://www.granitetruevalue.com/' },
  { id: 30, name: 'Chavis Furniture', url: 'https://www.chavisfurniture.com/', image: 'https://image.thum.io/get/width/600/https://www.chavisfurniture.com/' },
  { id: 31, name: 'Topline Appliance', url: 'https://toplinesuperstore.net/', image: 'https://image.thum.io/get/width/600/https://toplinesuperstore.net/' }
];

export const disclaimer = 'I worked on these migrations with the NMG team. Retailers own their content and may have updated their sites since launch.';

export const everbridalWork = [
  {
    id: 'lead-magnets',
    metric: '≈170',
    title: 'Registration forms and CRM',
    description: 'I checked the path from a visitor filling out a form on their phone to the follow-up they received.',
    tags: ['GoHighLevel', 'CRM automation', 'Forms', 'Responsive QA']
  },
  {
    id: 'web-redesigns',
    metric: '12+ platforms',
    title: 'Website Builds, Redesigns & Optimization',
    description: 'I redesigned client pages and fixed mobile layout problems in WordPress, Wix, Squarespace and older site builders.',
    tags: ['CMS delivery', 'Legacy platforms', 'Hosting', 'Technical support']
  },
  {
    id: 'delivery-system',
    metric: '1st',
    title: 'Standardized Delivery Workflow',
    description: 'Introduced the team\'s first structured web-development process, from request intake and implementation through QA, maintenance, and account-status changes.',
    tags: ['Process design', 'Web operations', 'Maintenance', 'Quality control']
  }
];

export const everbridalPlatforms = [
  {
    id: 'wordpress',
    title: 'WordPress ecosystem',
    description: 'WordPress projects delivered with Elementor, Divi, Avada, Gutenberg, Beaver Builder, Bricks, and other theme or builder configurations.'
  },
  {
    id: 'website-platforms',
    title: 'Website platforms',
    description: 'Webflow, Wix, Squarespace 7.1 and legacy versions, Duda, Mopro, Amadeus, Weebly, Durable, and Showit.'
  },
  {
    id: 'hosting',
    title: 'Hosting & infrastructure',
    description: 'GoDaddy website builder, domains, and hosting; DreamHost domains, account administration, WordPress hosting, and SQL.'
  }
];

export const freelanceWork = [
  {
    id: 'solanique-group',
    metric: 'Design + Dev',
    title: 'Solanique Group Custom WordPress Theme',
    description: 'I planned the navigation, designed the pages and built the WordPress theme in PHP. I also handled accessibility, performance and technical SEO checks before launch.',
    tags: ['WordPress', 'PHP', 'Vite', 'Vanilla JavaScript', 'Accessibility', 'SEO & performance'],
    link: 'https://solaniquegroup.com/',
    linkLabel: 'View live website',
    note: 'Freelance web design and development contract. Client content and brand assets remain the property of Solanique Group.'
  },
  {
    id: 'seasonal-emails',
    metric: '28 drafts',
    title: 'Solanique Group seasonal emails',
    description: 'I designed HTML emails in English and Spanish for 14 occasions and checked 52 desktop and mobile previews in GoHighLevel.',
    tags: ['HTML email', 'Inline CSS', 'GoHighLevel']
  },
  {
    id: 'fennec-mobile',
    metric: 'iOS + Android',
    title: 'Fennec Mobile App Contract',
    description: 'Completed the React Native iOS build, delivered interface improvements with reusable components, and advanced the Android build toward feature parity while collaborating on a Figma-led redesign.',
    tags: ['React Native', 'Figma', 'Reusable components', 'Mobile UX'],
    note: 'Private contract work - public product links and client internals are intentionally omitted.'
  }
];
