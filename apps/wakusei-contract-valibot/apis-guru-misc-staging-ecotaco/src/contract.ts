import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['EcoTa.co API Root'],
    summary: 'Retrieve the version API',
  }),
  getAccounts: oc.route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Get current user',
  }),
  postAccounts: oc.route({
    method: 'POST',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Create a new account with an application key',
    successStatus: 201,
  }),
  putAccounts: oc.route({
    method: 'PUT',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Update User',
  }),
  postAccountsPassword: oc.route({
    method: 'POST',
    path: '/accounts/password',
    tags: ['Accounts'],
    summary: 'Forget password with email',
    successStatus: 201,
  }),
  getAccountsPaymentMethods: oc.route({
    method: 'GET',
    path: '/accounts/payment_methods',
    tags: ['Accounts'],
    summary: 'Payment Methods',
  }),
  postAccountsSettings: oc.route({
    method: 'POST',
    path: '/accounts/settings',
    tags: ['Accounts'],
    summary: 'Settings',
  }),
  postAccountsSignIn: oc.route({
    method: 'POST',
    path: '/accounts/sign_in',
    tags: ['Accounts'],
    summary: 'Login with email, password and application key',
  }),
  putAccountsUpdatePassword: oc.route({
    method: 'PUT',
    path: '/accounts/update_password',
    tags: ['Accounts'],
    summary: 'Update Password',
  }),
  postAddressesPlacesAutocomplete: oc.route({
    method: 'POST',
    path: '/addresses/places_autocomplete',
    tags: ['Adresses'],
    summary: 'Get autocomplete places',
    description:
      'For searching places just send the following attributes :\n\n- **longitude** (optional, float) : The location longitude for the seach\n\n- **latitude** (optional, float) : The location latitude for the seach\n\n- **search** (required, string) : The search text (most than 3 char)',
  }),
  postAddressesPlacesDetails: oc.route({
    method: 'POST',
    path: '/addresses/places_details',
    tags: ['Adresses'],
    summary: 'Get autocomplete places details',
  }),
  getCatchementAreas: oc.route({
    method: 'GET',
    path: '/catchement_areas',
    tags: ['Catchement Areas'],
    summary: 'List all catchement areas',
  }),
  getCatchementAreasId: oc
    .route({
      method: 'GET',
      path: '/catchement_areas/{id}',
      tags: ['Catchement Areas'],
      summary: 'Get a Catchement Area',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getCreditCards: oc.route({
    method: 'GET',
    path: '/credit_cards',
    tags: ['CreditCards'],
    summary: 'List all CreditCards for the current User',
  }),
  getCreditCardsId: oc
    .route({
      method: 'GET',
      path: '/credit_cards/{id}',
      tags: ['CreditCards'],
      summary: 'Get a CreditCard',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getProducts: oc.route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'List all products',
  }),
  getProductsId: oc
    .route({ method: 'GET', path: '/products/{id}', tags: ['Products'], summary: 'Get a Product' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getPromotionalCodes: oc.route({
    method: 'GET',
    path: '/promotional_codes',
    tags: ['Promotional Codes'],
    summary: 'Get all promotional codes for user',
  }),
  postPromotionalCodes: oc.route({
    method: 'POST',
    path: '/promotional_codes',
    tags: ['Promotional Codes'],
    summary: 'Add a promotional code',
    successStatus: 201,
  }),
  getRidesId: oc
    .route({ method: 'GET', path: '/rides/{id}', tags: ['Rides'], summary: 'Get a ride' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getRidesIdCancel: oc
    .route({
      method: 'GET',
      path: '/rides/{id}/cancel',
      tags: ['Rides'],
      summary: 'Cancel a Ride',
      description: '**Must be authenticate**',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getRidesIdCancelFees: oc
    .route({
      method: 'GET',
      path: '/rides/{id}/cancel_fees',
      tags: ['Rides'],
      summary: 'Cancel fee of a Ride',
      description: '**Must be authenticate**',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getRidesIdEstimate: oc
    .route({
      method: 'GET',
      path: '/rides/{id}/estimate',
      tags: ['Rides'],
      summary: 'Estimate a ride',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  postRidesIdReserve: oc
    .route({
      method: 'POST',
      path: '/rides/{id}/reserve',
      tags: ['Rides'],
      summary: 'Reserve a ride',
      description:
        'To book, the ride must belong to the connected user. The ride must have a main passenger at least, the booking user id and the payment hash must be set.\n\n**Must be authenticate**',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getRidesPagePagePerPagePerPage: oc
    .route({
      method: 'GET',
      path: '/rides?page={page}&per_page={per_page}',
      tags: ['Rides'],
      summary: 'Get all user rides',
    })
    .input(
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  postRidesPagePagePerPagePerPage: oc.route({
    method: 'POST',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Create a ride',
    successStatus: 201,
  }),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/{version}',
      tags: ['EcoTa.co API Root'],
      summary: 'Retrieve the Entry Point on Version',
    })
    .input(v.object({ version: v.string() })),
}
