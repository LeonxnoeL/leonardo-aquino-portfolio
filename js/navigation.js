const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-item");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting)
                return;

            const currentSectionId = entry.target.id;

            navItems.forEach((item) => {

                item.classList.remove("active");

                if (
                    item.dataset.section === currentSectionId
                ) {
                    item.classList.add("active");
                }
            });
        });
    },

    {
        threshold: 0.3
    }
);

sections.forEach((section) => {
    observer.observe(section);
});