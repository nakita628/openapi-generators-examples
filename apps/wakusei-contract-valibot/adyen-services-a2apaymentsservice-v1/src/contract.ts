import { oc } from '@orpc/contract'
import {
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  IdealAuthLinkRequestSchema,
  IdealAuthLinkResponseSchema,
  IdealAuthenticateRequestSchema,
  IdealAuthenticateResponseSchema,
  IdealPaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  ProfileRegistrationRequestSchema,
  ProfileRegistrationResponseSchema,
} from './components'

export const contract = {
  postIdealProfileAuthLink: oc
    .route({
      method: 'POST',
      path: '/ideal/profile/auth-link',
      tags: ['iDEAL profiles'],
      summary: 'Manage an iDEAL profile',
      description:
        'Manage an already registered iDEAL profile. Generates a redirection URL to manage the iDEAL profile linked to the account holder from the request.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(IdealAuthLinkRequestSchema)
    .output(IdealAuthLinkResponseSchema),
  postIdealProfileAuthenticate: oc
    .route({
      method: 'POST',
      path: '/ideal/profile/authenticate',
      tags: ['iDEAL profiles'],
      summary: 'Authenticate iDEAL profile',
      description:
        'Generates an redirection URL to finish the authentication flow when requested by iDEAL. Before calling this endpoint, make sure that your user has completed multi-factor authentication.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(IdealAuthenticateRequestSchema)
    .output(IdealAuthenticateResponseSchema),
  postIdealProfileRegister: oc
    .route({
      method: 'POST',
      path: '/ideal/profile/register',
      tags: ['iDEAL profiles'],
      summary: 'Register an iDEAL profile',
      description:
        'Register a new iDEAL profile. The profile is linked to the account holder and payment instruments included in the request. The user must be redirected to the URL in the response to finish their IDEAL profile registration.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(ProfileRegistrationRequestSchema)
    .output(ProfileRegistrationResponseSchema),
  postPaymentsCancel: oc
    .route({
      method: 'POST',
      path: '/payments/cancel',
      tags: ['Payments'],
      summary: 'Cancel payment',
      description: 'Cancels the payment. Returns a URL for user redirection.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(CancelPaymentRequestSchema)
    .output(CancelPaymentResponseSchema),
  postPaymentsConfirm: oc
    .route({
      method: 'POST',
      path: '/payments/confirm',
      tags: ['Payments'],
      summary: 'Confirm payment',
      description:
        '    Confirms the payment using Strong Customer Authentication (SCA).\n\n    To confirm a payment you must make this request two times:\n\n    1. Make this request to initiate SCA and receive the WWW-Authenticate header.\n    2. After the user completes the SCA challenge, make this request again, including the updated WWW-Authenticate header.\n\n    The second response provides a redirection URL that guides the user to a payment success or failure page.\nFor more information, see our [documentation](https://docs.adyen.com/business-accounts/send-funds-ideal-integration).',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(ConfirmPaymentRequestSchema)
    .output(ConfirmPaymentResponseSchema),
  postPaymentsDetails: oc
    .route({
      method: 'POST',
      path: '/payments/details',
      tags: ['Payments'],
      summary: 'Retrieve payment details',
      description:
        'Returns the details of an open payment, which you must show to the user. Also provides a token required to [confirm](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/confirm) or [cancel](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/cancel) the payment.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(IdealPaymentDetailsRequestSchema)
    .output(PaymentDetailsResponseSchema),
}
