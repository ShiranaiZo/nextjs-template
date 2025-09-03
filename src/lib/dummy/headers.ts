export const dummyHeaders = [
    {
        'name': 'Home',
        'link': '/',
        'is_authentication': false,
        'children': null,
        'metadata': {
            'seoSlug': 'home'
        }
    },
    {
        'name': 'Profile',
        'link': '/profile',
        'is_authentication': false,
        'children': null,
        'metadata': {
            'seoSlug': 'profile'
        }
    },
    {
        'name': 'Product',
        'link': null,
        'is_authentication': false,
        'children': [
            {
                'name': 'Products',
                'link': '/products',
                'is_authentication': false,
                'children': null,
                'metadata': {
                    'seoSlug': 'products'
                }
            },
            {
                'name': 'Ingredients',
                'link': '/ingredients',
                'is_authentication': false,
                'children': null,
                'metadata': {
                    'seoSlug': 'ingredients'
                }
            },
        ],
        'metadata': null
    },
    {
        'name': 'Ask Our Expert',
        'link': '/ask-our-expert',
        'is_authentication': false,
        'children': null,
        'metadata': {
            'seoSlug': 'ask-our-expert'
        }
    },
    {
        'name': 'News',
        'link': null,
        'is_authentication': false,
        'children': [
            {
                'name': 'Articles',
                'link': '/articles',
                'is_authentication': false,
                'children': null,
                'metadata': {
                    'seoSlug': 'articles'
                }
            },
            {
                'name': 'Gallery',
                'link': '/gallery',
                'is_authentication': false,
                'children': null,
                'metadata': {
                    'seoSlug': 'gallery'
                }
            },
        ],
        'metadata': null
    },
    {
        'name': 'Try Me',
        'link': '/try-me',
        'is_authentication': false,
        'children': null,
        'metadata': {
            'seoSlug': 'try-me'
        }
    },
    {
        'name': 'Login',
        'link': '/login',
        'is_authentication': true,
        'children': null,
        'metadata': {
            'seoSlug': 'login'
        }
    },
    {
        'name': 'Register',
        'link': '/register',
        'is_authentication': true,
        'children': null,
        'metadata': {
            'seoSlug': 'register'
        }
    },
]