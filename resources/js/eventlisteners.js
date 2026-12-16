document.addEventListener('vue:loaded', () => {
    window.app.config.globalProperties.custom.value.comment = window.app.config.globalProperties.custom.value?.comment ?? ''

    window.$on('checkout-credentials-saved', (e) => {
        window.app.config.globalProperties.magentoCart('put', 'set-order-comment', {
            orderComment: {
                comment: window.app.config.globalProperties.custom.value.comment
            }
        })
    })
})
