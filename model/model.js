const homePage = `
   <div class="page-header" style="background-image: url('https://picsum.photos/id/1018/1200/400');">
      <h1>Welcome to Our Website</h1>
   </div>
   <div class="page-content">
      <h2>Our Mission</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
   </div>
`;

const aboutPage = `
   <div class="page-header" style="background-image: url('https://picsum.photos/id/1011/1200/400');">
      <h1>About Us</h1>
   </div>
   <div class="page-content">
      <h2>Who We Are</h2>
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
      <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
   </div>
`;

const productPage = `
   <div class="page-header" style="background-image: url('https://picsum.photos/id/1025/1200/400');">
      <h1>Our Products</h1>
   </div>
   <div class="page-content">
      <h2>What We Offer</h2>
      <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
      <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil.</p>
   </div>
`;

const contactPage = `
   <div class="page-header" style="background-image: url('https://picsum.photos/id/106/1200/400');">
      <h1>Contact Us</h1>
   </div>
   <div class="page-content">
      <h2>Get In Touch</h2>
      <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.</p>
      <p>Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.</p>
   </div>
`;

const pages = {
   homePage: homePage,
   aboutPage: aboutPage,
   productPage: productPage,
   contactPage: contactPage
};

export function changePage(pageName) {
   let navID = pageName + "Page";
   $("#app").html(pages[navID]);
   $(".page-header").css("opacity", 1);
}
