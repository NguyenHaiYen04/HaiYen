const accordionTitles = document.querySelectorAll('.filter-item-title');

        accordionTitles.forEach(title => {
            title.addEventListener('click', function (e) {
                e.preventDefault();

                const item = this.closest('.accordion-item');
                const content = this.nextElementSibling;
                const plusIcon = this.querySelector('.plus-icon');
                const isCurrentlyOpen = item.classList.contains('open');

                if (isCurrentlyOpen) {
                    content.classList.remove('open');
                    item.classList.remove('open');
                    this.classList.remove('active');
                    plusIcon.textContent = '+';
                } else {
                    document.querySelectorAll('.accordion-item.open').forEach(openItem => {
                        const openContent = openItem.querySelector('.accordion-content');
                        const openTitle = openItem.querySelector('.filter-item-title');
                        const openIcon = openItem.querySelector('.plus-icon');

                        openContent.classList.remove('open');
                        openItem.classList.remove('open');
                        openTitle.classList.remove('active');
                        openIcon.textContent = '+';
                    });

                    content.classList.add('open');
                    item.classList.add('open');
                    this.classList.add('active');
                    plusIcon.textContent = '-';
                }
            });
        });