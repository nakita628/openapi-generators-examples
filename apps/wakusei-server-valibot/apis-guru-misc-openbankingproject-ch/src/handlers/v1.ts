import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountDetailsSchema,
  AccountIdSchema,
  AccountListSchema,
  AuthorisationConfirmationResponseSchema,
  AuthorisationIdSchema,
  AuthorisationsSchema,
  BasketIdSchema,
  BulkPaymentInitiationWithStatusResponseSchema,
  ConfirmationOfFundsSchema,
  ConsentIdSchema,
  ConsentInformationResponse200JsonSchema,
  ConsentStatusResponse200Schema,
  ConsentsResponse201Schema,
  ConsentsSchema,
  FundsAvailableSchema,
  PaymentIdSchema,
  PaymentInitationRequestResponse201Schema,
  PaymentInitiationCancelResponse202Schema,
  PaymentInitiationStatusResponse200JsonSchema,
  PaymentInitiationWithStatusResponseSchema,
  PeriodicPaymentInitiationWithStatusResponseSchema,
  ReadAccountBalanceResponse200Schema,
  ScaStatusResponseSchema,
  SelectPsuAuthenticationMethodResponseSchema,
  SigningBasketResponse200Schema,
  SigningBasketResponse201Schema,
  SigningBasketSchema,
  SigningBasketStatusResponse200Schema,
  StartScaprocessResponseSchema,
  TransactionDetailsBodySchema,
  TransactionIdSchema,
  TransactionsResponse200JsonSchema,
  UpdatePsuAuthenticationResponseSchema,
  UpdatePsuIdenticationResponseSchema,
} from '../components'

export const getV1Accounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts',
    tags: ['Account Information Service (AIS)'],
    summary: 'Read account list',
    description:
      'Read the identifiers of the available payment account together with \nbooking balance information, depending on the consent granted.\n\nIt is assumed that a consent of the PSU to this access is already given and stored on the ASPSP system.\nThe addressed list of accounts depends then on the PSU ID and the stored consent addressed by consentId,\nrespectively the OAuth2 access token.\n\nReturns all identifiers of the accounts, to which an account access has been granted to through\nthe /consents endpoint by the PSU.\nIn addition, relevant information about the accounts and hyperlinks to corresponding account\ninformation resources are provided if a related consent has been already granted.\n\nRemark: Note that the /consents endpoint optionally offers to grant an access on all available\npayment accounts of a PSU.\nIn this case, this endpoint will deliver the information about all available payment accounts\nof the PSU at this ASPSP.\n',
  })
  .input(
    v.object({
      withBalance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account-id}',
    tags: ['Account Information Service (AIS)'],
    summary: 'Read account details',
    description:
      'Reads details about an account, with balances where required. \nIt is assumed that a consent of the PSU to \nthis access is already given and stored on the ASPSP system. \nThe addressed details of this account depends then on the stored consent addressed by consentId, \nrespectively the OAuth2 access token.\n\n**NOTE:** The account-id can represent a multicurrency account.\nIn this case the currency code is set to "XXX".\n\nGive detailed information about the addressed account.\n\nGive detailed information about the addressed account together with balance information\n',
  })
  .input(
    v.object({
      'account-id': AccountIdSchema,
      withBalance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ account: AccountDetailsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdBalances = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account-id}/balances',
    tags: ['Account Information Service (AIS)'],
    summary: 'Read balance',
    description:
      'Reads account data from a given account addressed by "account-id". \n\n**Remark:** This account-id can be a tokenised identification due to data protection reason since the path \ninformation might be logged on intermediary servers within the ASPSP sphere. \nThis account-id then can be retrieved by the "Get account list" call.\n\nThe account-id is constant at least throughout the lifecycle of a given consent.\n',
  })
  .input(v.object({ 'account-id': AccountIdSchema }))
  .output(ReadAccountBalanceResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdTransactions = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account-id}/transactions',
    tags: ['Account Information Service (AIS)'],
    summary: 'Read transaction list of an account',
    description:
      'Read transaction reports or transaction lists of a given account ddressed by "account-id", depending on the steering parameter\n"bookingStatus" together with balances.\n\nFor a given account, additional parameters are e.g. the attributes "dateFrom" and "dateTo".\nThe ASPSP might add balance information, if transaction lists without balances are not supported.\n',
  })
  .input(
    v.object({
      'account-id': AccountIdSchema,
      dateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      entryReferenceFrom: v.optional(v.string()),
      bookingStatus: v.picklist(['information', 'booked', 'pending', 'both']),
      deltaList: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      withBalance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TransactionsResponse200JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account-id}/transactions/{transactionId}',
    tags: ['Account Information Service (AIS)'],
    summary: 'Read transaction details',
    description:
      'Reads transaction details from a given transaction addressed by "transactionId" on a given account addressed by "account-id".\nThis call is only available on transactions as reported in a JSON format.\n\n**Remark:** Please note that the PATH might be already given in detail by the corresponding entry of the response of the\n"Read Transaction List" call within the _links subfield.\n',
  })
  .input(v.object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }))
  .output(v.object({ transactionsDetails: TransactionDetailsBodySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Consents = os
  .route({
    method: 'POST',
    path: '/v1/consents',
    tags: ['Account Information Service (AIS)'],
    summary: 'Create consent',
    description:
      'This method create a consent resource, defining access rights to dedicated accounts of \na given PSU-ID. These accounts are addressed explicitly in the method as \nparameters as a core function.\n\n**Side Effects**\nWhen this consent request is a request where the "recurringIndicator" equals "true",\nand if it exists already a former consent for recurring access on account information \nfor the addressed PSU, then the former consent automatically expires as soon as the new \nconsent request is authorised by the PSU.\n\nOptional Extension:\nAs an option, an ASPSP might optionally accept a specific access right on the access on all PSD2 related services for all available accounts.\n\nAs another option an ASPSP might optionally also accept a command, where only access rights are inserted without mentioning the addressed account. \nThe relation to accounts is then handled afterwards between PSU and ASPSP. \nThis option is not supported for the Embedded SCA Approach. \nAs a last option, an ASPSP might in addition accept a command with access rights\n  * to see the list of available payment accounts or\n  * to see the list of available payment accounts with balances.\n',
    successStatus: 201,
  })
  .input(ConsentsSchema)
  .output(ConsentsResponse201Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/v1/consents/{consentId}',
    tags: ['Account Information Service (AIS)'],
    summary: 'Get consent request',
    description:
      'Returns the content of an account information consent object. \nThis is returning the data for the TPP especially in cases, \nwhere the consent was directly managed between ASPSP and PSU e.g. in a redirect SCA Approach.\n',
  })
  .input(v.object({ consentId: ConsentIdSchema }))
  .output(ConsentInformationResponse200JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/v1/consents/{consentId}',
    tags: ['Account Information Service (AIS)'],
    summary: 'Delete Consent',
    description: 'The TPP can delete an account information consent object if needed.',
    successStatus: 204,
  })
  .input(v.object({ consentId: ConsentIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConsentsConsentIdAuthorisations = os
  .route({
    method: 'GET',
    path: '/v1/consents/{consentId}/authorisations',
    tags: ['Account Information Service (AIS)'],
    summary: 'Get consent authorisation sub-resources request',
    description:
      'Return a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
  })
  .input(v.object({ consentId: ConsentIdSchema }))
  .output(AuthorisationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConsentsConsentIdAuthorisations = os
  .route({
    method: 'POST',
    path: '/v1/consents/{consentId}/authorisations',
    tags: ['Account Information Service (AIS)', 'Common Services'],
    summary: 'Start the authorisation process for a consent',
    description:
      "Create an authorisation sub-resource and start the authorisation process of a consent.\nThe message might in addition transmit authentication and authorisation related data.\n\nhis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the consent.\n\nThe ASPSP might make the usage of this access method unnecessary,\nsince the related authorisation resource will be automatically created by\nthe ASPSP after the submission of the consent data with the first POST consents call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with an 'startAuthorisation' hyperlink in the preceding Payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication', \n    * 'startAuthorisationWithPsuAuthentication' \n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with an 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
    successStatus: 201,
  })
  .input(v.object({ consentId: ConsentIdSchema }))
  .output(StartScaprocessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConsentsConsentIdAuthorisationsAuthorisationId = os
  .route({
    method: 'GET',
    path: '/v1/consents/{consentId}/authorisations/{authorisationId}',
    tags: ['Account Information Service (AIS)', 'Common Services'],
    summary: 'Read the SCA status of the consent authorisation',
    description:
      "This method returns the SCA status of a consent initiation's authorisation sub-resource.\n",
  })
  .input(v.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }))
  .output(ScaStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConsentsConsentIdAuthorisationsAuthorisationId = os
  .route({
    method: 'PUT',
    path: '/v1/consents/{consentId}/authorisations/{authorisationId}',
    tags: ['Account Information Service (AIS)', 'Common Services'],
    summary: 'Update PSU Data for consents',
    description:
      'This method update PSU data on the consents  resource if needed.\nIt may authorise a consent within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a consent request if needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the Account Information Consent Request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA Approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
  })
  .input(v.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }))
  .output(
    v.union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConsentsConsentIdStatus = os
  .route({
    method: 'GET',
    path: '/v1/consents/{consentId}/status',
    tags: ['Account Information Service (AIS)'],
    summary: 'Consent status request',
    description: 'Read the status of an account information consent resource.',
  })
  .input(v.object({ consentId: ConsentIdSchema }))
  .output(ConsentStatusResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FundsConfirmations = os
  .route({
    method: 'POST',
    path: '/v1/funds-confirmations',
    tags: ['Confirmation of Funds Service (PIIS)'],
    summary: 'Confirmation of funds request',
    description:
      'Creates a confirmation of funds request at the ASPSP. Checks whether a specific amount is available at point of time of the request on an account linked to a given tuple card issuer(TPP)/card number, or addressed by IBAN and TPP respectively.\nIf the related extended services are used a conditional Consent-ID is contained in the header. This field is contained but commented out in this specification.',
  })
  .input(ConfirmationOfFundsSchema)
  .output(
    v.pipe(
      v.object({ fundsAvailable: FundsAvailableSchema }),
      v.description(
        'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SigningBaskets = os
  .route({
    method: 'POST',
    path: '/v1/signing-baskets',
    tags: ['Signing Baskets Service (SBS)'],
    summary: 'Create a signing basket resource',
    description:
      'Create a signing basket resource for authorising several transactions with one SCA method. \nThe resource identifications of these transactions are contained in the payload of this access method\n',
    successStatus: 201,
  })
  .input(SigningBasketSchema)
  .output(SigningBasketResponse201Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigningBasketsBasketId = os
  .route({
    method: 'GET',
    path: '/v1/signing-baskets/{basketId}',
    tags: ['Signing Baskets Service (SBS)'],
    summary: 'Returns the content of an signing basket object',
    description: 'Returns the content of a signing basket object.',
  })
  .input(v.object({ basketId: BasketIdSchema }))
  .output(SigningBasketResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SigningBasketsBasketId = os
  .route({
    method: 'DELETE',
    path: '/v1/signing-baskets/{basketId}',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Delete the signing basket',
    description:
      'Delete the signing basket structure as long as no (partial) authorisation has yet been applied.\nThe undlerying transactions are not affected by this deletion.\n\nRemark: The signing basket as such is not deletable after a first (partial) authorisation has been applied.\nNevertheless, single transactions might be cancelled on an individual basis on the XS2A interface.\n',
    successStatus: 204,
  })
  .input(v.object({ basketId: BasketIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigningBasketsBasketIdAuthorisations = os
  .route({
    method: 'GET',
    path: '/v1/signing-baskets/{basketId}/authorisations',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Get signing basket authorisation sub-resources request',
    description:
      'Read a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
  })
  .input(v.object({ basketId: BasketIdSchema }))
  .output(AuthorisationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SigningBasketsBasketIdAuthorisations = os
  .route({
    method: 'POST',
    path: '/v1/signing-baskets/{basketId}/authorisations',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Start the authorisation process for a signing basket',
    description:
      "Create an authorisation sub-resource and start the authorisation process of a signing basket.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the signing-baskets.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST signing basket call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication', \n    * 'startAuthorisationWithPsuAuthentication' \n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP.\n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded\n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
    successStatus: 201,
  })
  .input(v.object({ basketId: BasketIdSchema }))
  .output(StartScaprocessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigningBasketsBasketIdAuthorisationsAuthorisationId = os
  .route({
    method: 'GET',
    path: '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Read the SCA status of the signing basket authorisation',
    description:
      "This method returns the SCA status of a signing basket's authorisation sub-resource.\n",
  })
  .input(v.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }))
  .output(ScaStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SigningBasketsBasketIdAuthorisationsAuthorisationId = os
  .route({
    method: 'PUT',
    path: '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Update PSU data for signing basket',
    description:
      'This method update PSU data on the signing basket resource if needed. \nIt may authorise a igning basket within the embedded SCA approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of \nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a consent request if needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific Update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the account information consent request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization Method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
  })
  .input(v.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }))
  .output(
    v.union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigningBasketsBasketIdStatus = os
  .route({
    method: 'GET',
    path: '/v1/signing-baskets/{basketId}/status',
    tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    summary: 'Read the status of the signing basket',
    description: 'Returns the status of a signing basket object.\n',
  })
  .input(v.object({ basketId: BasketIdSchema }))
  .output(SigningBasketStatusResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentServicePaymentProduct = os
  .route({
    method: 'POST',
    path: '/v1/{payment-service}/{payment-product}',
    tags: ['Payment Initiation Service (PIS)'],
    summary: 'Payment initiation request',
    description:
      "This method is used to initiate a payment at the ASPSP.\n\n## Variants of payment initiation requests\n\nThis method to initiate a payment initiation at the ASPSP can be sent with either a JSON body or an pain.001 body depending on the payment product in the path.\n\nThere are the following **payment products**:\n\n  - Payment products with payment information in *JSON* format:\n    - ***domestic-swiss-credit-transfers-isr***\n    - ***domestic-swiss-credit-transfers***\n    - ***domestic-swiss-credit-transfers-qr***\n    - ***domestic-swiss-foreign-credit-transfers***\n    - ***swiss-sepa-credit-transfers***\n    - ***swiss-cross-border-credit-transfers***\n  - Payment products with payment information in *SIX pain.001* XML format:\n    - ***pain.001-sepa-credit-transfers***\n    - ***pain.001-cross-border-credit-transfers***\n    - ***pain.001-swiss-six-credit-transfers***\n\nFurthermore the request body depends on the **payment-service**:\n  * ***payments***: A single payment initiation request.\n  * ***bulk-payments***: A collection of several payment initiation requests.\n  \n    In case of a *pain.001* message there are more than one payments contained in the *pain.001 message.\n\n    In case of a *JSON* there are several JSON payment blocks contained in a joining list.\n  * ***periodic-payments***:\n    Create a standing order initiation resource for recurrent i.e. periodic payments addressable under {paymentId}\n     with all data relevant for the corresponding payment product and the execution of the standing order contained in a JSON body.\n\nThis is the first step in the API to initiate the related recurring/periodic payment.\n\n## Single and mulitilevel SCA Processes\n\nThe payment initiation requests are independent from the need of one or multilevel \nSCA processing, i.e. independent from the number of authorisations needed for the execution of payments. \n\nBut the response messages are specific to either one SCA processing or multilevel SCA processing. \n\nFor payment initiation with multilevel SCA, this specification requires an explicit start of the authorisation, \ni.e. links directly associated with SCA processing like 'scaRedirect' or 'scaOAuth' cannot be contained in the \nresponse message of a Payment Initation Request for a payment, where multiple authorisations are needed. \nAlso if any data is needed for the next action, like selecting an SCA method is not supported in the response, \nsince all starts of the multiple authorisations are fully equal. \nIn these cases, first an authorisation sub-resource has to be generated following the 'startAuthorisation' link.\n",
    successStatus: 201,
    successDescription: 'CREATED',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
    }),
  )
  .output(PaymentInitationRequestResponse201Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentId = os
  .route({
    method: 'GET',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}',
    tags: ['Payment Initiation Service (PIS)'],
    summary: 'Get payment information',
    description: 'Returns the content of a payment object',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(
    v.union([
      PaymentInitiationWithStatusResponseSchema,
      PeriodicPaymentInitiationWithStatusResponseSchema,
      BulkPaymentInitiationWithStatusResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PaymentServicePaymentProductPaymentId = os
  .route({
    method: 'DELETE',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}',
    tags: ['Payment Initiation Service (PIS)'],
    summary: 'Payment cancellation request',
    description:
      "This method initiates the cancellation of a payment. \nDepending on the payment-service, the payment-product and the ASPSP's implementation, \nthis TPP call might be sufficient to cancel a payment. \nIf an authorisation of the payment cancellation is mandated by the ASPSP, \na corresponding hyperlink will be contained in the response message.\n\nCancels the addressed payment with resource identification paymentId if applicable to the payment-service, payment-product and received in product related timelines (e.g. before end of business day for scheduled payments of the last business day before the scheduled execution day). \n\nThe response to this DELETE command will tell the TPP whether the\n  * access method was rejected,\n  * access method was successful, or\n  * access method is generally applicable, but further authorisation processes are needed.\n",
    successStatus: 202,
    successDescription: 'Received',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(PaymentInitiationCancelResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentIdAuthorisations = os
  .route({
    method: 'GET',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    summary: 'Get payment initiation authorisation sub-resources request',
    description:
      'Read a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(AuthorisationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentServicePaymentProductPaymentIdAuthorisations = os
  .route({
    method: 'POST',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    summary: 'Start the authorisation process for a payment initiation',
    description:
      "Create an authorisation sub-resource and start the authorisation process.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the transaction.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST payments/{payment-product} call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding Payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication'\n    * 'startAuthorisationWithPsuAuthentication'\n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    Payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
    successStatus: 201,
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(StartScaprocessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId = os
  .route({
    method: 'GET',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    summary: 'Read the SCA status of the payment authorisation',
    description:
      "This method returns the SCA status of a payment initiation's authorisation sub-resource.\n",
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
      authorisationId: AuthorisationIdSchema,
    }),
  )
  .output(ScaStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId = os
  .route({
    method: 'PUT',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    summary: 'Update PSU data for payment initiation',
    description:
      'This methods updates PSU data on the authorisation resource if needed.\nIt may authorise a payment within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of payment initiation services needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific update PSU data request is only applicable for\n  * adding the PSU identification, if not provided yet in the payment initiation request or the account information consent request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU Data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA Approach might depend on the chosen SCA method. \nFor that reason, the following possible Update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
      authorisationId: AuthorisationIdSchema,
    }),
  )
  .output(
    v.union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations = os
  .route({
    method: 'GET',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    tags: ['Payment Initiation Service (PIS)'],
    summary:
      'Will deliver an array of resource identifications to all generated cancellation authorisation sub-resources',
    description: 'Retrieve a list of all created cancellation authorisation sub-resources.\n',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(AuthorisationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations = os
  .route({
    method: 'POST',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    summary: 'Start the authorisation process for the cancellation of the addressed payment',
    description:
      "Creates an authorisation sub-resource and start the authorisation process of the cancellation of the addressed payment.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the cancellation-authorisation.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST payments/{payment-product} call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication'\n    * 'startAuthorisationWithPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection' \n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
    successStatus: 201,
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(StartScaprocessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId =
  os
    .route({
      method: 'GET',
      path: '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
      summary: "Read the SCA status of the payment cancellation's authorisation",
      description:
        "This method returns the SCA status of a payment initiation's authorisation sub-resource.\n",
    })
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    )
    .output(ScaStatusResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId =
  os
    .route({
      method: 'PUT',
      path: '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
      summary: 'Update PSU data for payment initiation cancellation',
      description:
        'This method updates PSU data on the cancellation authorisation resource if needed. \nIt may authorise a cancellation of the payment within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a cancellation authorisation within the payment initiation services needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific Update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the Account Information Consent Request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
    })
    .input(
      v.object({
        'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': v.picklist([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    )
    .output(
      v.union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentServicePaymentProductPaymentIdStatus = os
  .route({
    method: 'GET',
    path: '/v1/{payment-service}/{payment-product}/{paymentId}/status',
    tags: ['Payment Initiation Service (PIS)'],
    summary: 'Payment initiation status request',
    description: 'Check the transaction status of a payment initiation.',
  })
  .input(
    v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  )
  .output(PaymentInitiationStatusResponse200JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
