import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApiKeyRequestSchema,
  CobrandLoginRequestSchema,
  CreateAccountRequestSchema,
  CreateCobrandNotificationEventSchema,
  CreateConfigsNotificationEventSchema,
  EvaluateAddressRequestSchema,
  FieldSchema,
  ProviderAccountPreferencesSchema,
  ProvidersDatasetSchema,
  TransactionCategorizationRuleInfoSchema,
  TransactionCategoryRequestSchema,
  UpdateAccountInfoSchema,
  UpdateCategoryRequestSchema,
  UpdateCobrandNotificationEventSchema,
  UpdateConfigsNotificationEventSchema,
  UpdateTransactionSchema,
  UpdateUserRequestSchema,
  UpdateVerificationRequestSchema,
  UserRequestSchema,
  VerificationRequestSchema,
  VerifyTransactionCriteriaSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description:
        'The get accounts service provides information about accounts added by the user.<br>By default, this service returns information for active and to be closed accounts.<br>If requestId is provided, the accounts that are updated in the context of the requestId will be provided in the response.<br><br><b>Note:</b><br><li>fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</li><li>fullAccountNumberList, PII (Personal Identifiable Information) and holder details are not available by default, as it is a premium feature that needs security approval. This will not be available for testing in Sandbox environment.</li>',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        container: v.optional(v.string()),
        include: v.optional(v.string()),
        providerAccountId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    ),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Add Manual Account',
      description:
        'The add account service is used to add manual accounts.<br>The response of add account service includes the account name , account number and Yodlee generated account id.<br>All manual accounts added will be included as part of networth calculation by default.<br>Add manual account support is available for bank, card, investment, insurance and loan container only.<br><br><b>Note:</b> <li>A real estate account addition is only supported for SYSTEM and MANUAL valuation type.</li>',
    })
    .input(CreateAccountRequestSchema),
  postAccountsEvaluateAddress: oc
    .route({
      method: 'POST',
      path: '/accounts/evaluateAddress',
      tags: ['Accounts'],
      summary: 'Evaluate Address',
      description:
        'Use this service to validate the address before adding the real estate account.<br>If the address is valid, the service will return the complete address information.<br>The response will contain multiple addresses if the user-provided input matches with multiple entries in the vendor database.<br>In the case of multiple matches, the user can select the appropriate address from the list and then invoke the add account service with the complete address.<br><br><b>Note:</b> <li>Yodlee recommends to use this service before adding the real estate account to avoid failures.</li>',
    })
    .input(EvaluateAddressRequestSchema),
  getAccountsHistoricalBalances: oc
    .route({
      method: 'GET',
      path: '/accounts/historicalBalances',
      tags: ['Accounts'],
      summary: 'Get Historical Balances',
      description:
        'The historical balances service is used to retrieve the historical balances for an account or a user.<br>Historical balances are daily (D), weekly (W), and monthly (M). <br>The interval input should be passed as D, W, and M to retrieve the desired historical balances. The default interval is daily (D). <br>When no account id is provided, historical balances of the accounts that are active, to be closed, and closed are provided in the response. <br>If the fromDate and toDate are not passed, the last 90 days of data will be provided. <br>The fromDate and toDate should be passed in the YYYY-MM-DD format. <br>The date field in the response denotes the date for which the balance is requested.<br>includeCF needs to be sent as true if the customer wants to return carried forward balances for a date when the data is not available. <br>asofDate field in the response denotes the date as of which the balance was updated for that account.<br>When there is no balance available for a requested date and if includeCF is sent as true, the previous date for which the balance is available is provided in the response. <br>When there is no previous balance available, no data will be sent.',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        includeCF: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        toDate: v.optional(v.string()),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Get Account Details',
      description:
        'The get account details service provides detailed information of an account.<br><br><b>Note:</b><li>fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</li>',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    ),
  putAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Update Account',
      description:
        'The update account service is used to update manual and aggregated accounts.<br>The HTTP response code is 204 (Success without content).<br>Update manual account support is available for bank, card, investment, insurance, loan, otherAssets, otherLiabilities and realEstate containers only.<br><br><b>Note:</b><li> A real estate account update is only supported for SYSTEM and MANUAL valuation type.</li><li> Attribute <b>isEbillEnrolled</b> is deprecated as it is applicable for bill accounts only.</li>',
      successStatus: 204,
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        account: UpdateAccountInfoSchema,
      }),
    ),
  deleteAccountsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Delete Account',
      description:
        'The delete account service allows an account to be deleted.<br>This service does not return a response. The HTTP response code is 204 (Success with no content).<br>',
      successStatus: 204,
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAuthApiKey: oc.route({
    method: 'GET',
    path: '/auth/apiKey',
    tags: ['Auth'],
    summary: 'Get API Keys',
    description:
      'This endpoint provides the list of API keys that exist for a customer.<br>You can use one of the following authorization methods to access this API:<br><ol><li>cobsession</li><li>JWT token</li></ol><b>Notes:</b><li>This service is not available in developer sandbox environment and will be made available for testing in your dedicated environment. ',
  }),
  postAuthApiKey: oc
    .route({
      method: 'POST',
      path: '/auth/apiKey',
      tags: ['Auth'],
      summary: 'Generate API Key',
      description:
        'This endpoint is used to generate an API key. The RSA public key you provide should be in 2048 bit PKCS#8 encoded format. <br>A public key is a mandatory input for generating the API key.<br/>The public key should be a unique key. The apiKeyId you get in the response is what you should use to generate the JWT token.<br> You can use one of the following authorization methods to access<br/>this API:<br><ol><li>cobsession</li><li>JWT token</li></ol> Alternatively, you can use base 64 encoded cobrandLogin and cobrandPassword in the Authorization header (Format: Authorization: Basic <encoded value of cobrandLogin: cobrandPassword>)<br><br><b>Note:</b><br><li>This service is not available in developer sandbox environment and will be made available for testing in your dedicated environment. The content type has to be passed as application/json for the body parameter.</li>',
      successStatus: 201,
    })
    .input(ApiKeyRequestSchema),
  deleteAuthApiKeyKey: oc
    .route({
      method: 'DELETE',
      path: '/auth/apiKey/{key}',
      tags: ['Auth'],
      summary: 'Delete API Key',
      description:
        'This endpoint allows an existing API key to be deleted.<br>You can use one of the following authorization methods to access this API:<br><ol><li>cobsession</li><li>JWT token</li></ol> <b>Notes:</b> <li>This service is not available in developer sandbox environment and will be made availablefor testing in your dedicated environment. ',
      successStatus: 201,
    })
    .input(v.object({ key: v.string() })),
  postAuthToken: oc.route({
    method: 'POST',
    path: '/auth/token',
    tags: ['Auth'],
    summary: 'Generate Access Token',
    description:
      "<b>Generate Access Token using client credential authentication.</b><br>This service returns access tokens required to access Yodlee 1.1 APIs. These tokens are the simplest and easiest of several alternatives for authenticating with Yodlee servers.<br>The most commonly used services obtain data specific to an end user (your customer). For these services, you need a <b>user access token</b>. These are simply tokens created with the user name parameter (<b>loginName</b>) set to the id of your end user.  <i><br><br><b>Note:</b> You determine this id and you must ensure it's unique among all your customers.</i> <br><br>Each token issued has an associated user. The token passed in the http headers explicitly names the user referenced in that API call.<br><br>Some of the APIs do administrative work, and don't reference an end user. <br/>One example of administrative work is key management. Another example is registering a new user explicitly, with <b>POST /user/register</b> call or subscribe to webhook, with <b>POST /config/notifications/events/{eventName}</b>. <br/>To invoke these, you need an <b>admin access token</b>. Create this by passing in your admin user login name in place of a regular user name.<br><br>This service also allows for simplified registration of new users. Any time you pass in a user name not already in use, the system will automatically implicitly create a new user for you. <br>This user will naturally have very few associated details. You can later provide additional user information by calling the <b>PUT user/register service</b>.<br><br><b>Notes:</b><li>The content type has to be passed as application/x-www-form-urlencoded.<li>Upgrading to client credential authentication requires infrastructure reconfiguration. <li>Customers wishing to switch from another authentication scheme to client credential authentication, please contact Yodlee Client Services.</li>",
    successStatus: 201,
  }),
  deleteAuthToken: oc.route({
    method: 'DELETE',
    path: '/auth/token',
    tags: ['Auth'],
    summary: 'Delete Token',
    description:
      'This endpoint revokes the token passed in the Authorization header. This service is applicable for JWT-based (and all API key-based) authentication and also client credential (clientId and secret) based authentication. This service does not return a response body. The HTTP response code is 204 (success with no content). <br>Tokens generally have limited lifetime of up to 30 minutes. You will call this service when you finish working with one user, and you want to delete the valid token rather than simply letting it expire.<br><br><b>Note:</b> <li>Revoking an access token (either type, admin or a user token) can take up to 2 minutes, as the tokens are stored on a distributed system.<br/>',
    successStatus: 204,
  }),
  getCobrandConfigNotificationsEvents: oc
    .route({
      method: 'GET',
      path: '/cobrand/config/notifications/events',
      tags: ['Cobrand'],
      summary: 'Get Subscribed Events',
      description:
        '<b>Refer GET /configs/notifications/events.</b><br>The get events service provides the list of events for which consumers subscribed <br>to receive notifications. <br>',
      deprecated: true,
    })
    .input(
      v.object({
        eventName: v.optional(v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'])),
      }),
    ),
  postCobrandConfigNotificationsEventsEventName: oc
    .route({
      method: 'POST',
      path: '/cobrand/config/notifications/events/{eventName}',
      tags: ['Cobrand'],
      summary: 'Subscribe Event',
      description:
        '<b>Refer POST /configs/notifications/events/{eventName}.</b><br>The subscribe events service is used to subscribe to an event for receiving notifications.<br>The callback URL, where the notification will be posted should be provided to this service.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br>Customers can subscribe to REFRESH,DATA_UPDATES and AUTO_REFRESH_UPDATES event.<br><br><b>Notes</b>:<br>This service is not available in developer sandbox/test environment and will be made available for testing in your dedicated environment, once the contract is signed.<br>The content type has to be passed as application/json for the body parameter.<br>',
      deprecated: true,
      successStatus: 201,
    })
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: CreateCobrandNotificationEventSchema,
      }),
    ),
  putCobrandConfigNotificationsEventsEventName: oc
    .route({
      method: 'PUT',
      path: '/cobrand/config/notifications/events/{eventName}',
      tags: ['Cobrand'],
      summary: 'Update Subscription',
      description:
        '<b>Refer PUT /configs/notifications/events/{eventName}.</b><br>The update events service is used to update the callback URL.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br><b>Note:</b> The content type has to be passed as application/json for the body parameter. <br>',
      deprecated: true,
      successStatus: 204,
    })
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: UpdateCobrandNotificationEventSchema,
      }),
    ),
  deleteCobrandConfigNotificationsEventsEventName: oc
    .route({
      method: 'DELETE',
      path: '/cobrand/config/notifications/events/{eventName}',
      tags: ['Cobrand'],
      summary: 'Delete Subscription',
      description:
        '<b>Refer DELETE /configs/notifications/events/{eventName}.</b><br>The delete events service is used to unsubscribe from an events service.<br>',
      deprecated: true,
      successStatus: 204,
    })
    .input(
      v.object({ eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }),
    ),
  postCobrandLogin: oc
    .route({
      method: 'POST',
      path: '/cobrand/login',
      tags: ['Cobrand'],
      summary: 'Cobrand Login',
      description:
        'The cobrand login service authenticates a cobrand.<br>Cobrand session in the response includes the cobrand session token (cobSession) <br>which is used in subsequent API calls like registering or signing in the user. <br>The idle timeout for a cobrand session is 2 hours and the absolute timeout is 24 hours. This service can be <br>invoked to create a new cobrand session token. <br><b>Note:</b> This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>The content type has to be passed as application/json for the body parameter. <br>',
    })
    .input(CobrandLoginRequestSchema),
  postCobrandLogout: oc.route({
    method: 'POST',
    path: '/cobrand/logout',
    tags: ['Cobrand'],
    summary: 'Cobrand Logout',
    description:
      'The cobrand logout service is used to log out the cobrand.<br>This service does not return a response. The HTTP response code is 204 (Success with no content).<br><b>Note:</b> This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
    successStatus: 204,
    successDescription: 'Logout successful',
  }),
  getCobrandPublicKey: oc.route({
    method: 'GET',
    path: '/cobrand/publicKey',
    tags: ['Cobrand'],
    summary: 'Get Public Key',
    description:
      '<b>Refer GET /configs/publicKey.</b><br>The get public key service provides the customer the public key that should be used to encrypt the user credentials before sending it to Yodlee.<br>This endpoint is useful only for PKI enabled.<br>',
    deprecated: true,
  }),
  getConfigsNotificationsEvents: oc
    .route({
      method: 'GET',
      path: '/configs/notifications/events',
      tags: ['Configs'],
      summary: 'Get Subscribed Notification Events',
      description:
        'The get events service provides the list of events for which consumers subscribed to receive notifications. <br>',
    })
    .input(
      v.object({
        eventName: v.optional(v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'])),
      }),
    ),
  postConfigsNotificationsEventsEventName: oc
    .route({
      method: 'POST',
      path: '/configs/notifications/events/{eventName}',
      tags: ['Configs'],
      summary: 'Subscribe For Notification Event',
      description:
        'The subscribe events service is used to subscribe to an event for receiving notifications.<br>The callback URL, where the notification will be posted should be provided to this service.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br>Customers can subscribe to REFRESH,DATA_UPDATES and AUTO_REFRESH_UPDATES event.<br><br><b>Notes:</b><li>This service is not available in developer sandbox/test environment and will be made available for testing in your dedicated environment, once the contract is signed.<li>The content type has to be passed as application/json for the body parameter.</li>',
      successStatus: 201,
    })
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: CreateConfigsNotificationEventSchema,
      }),
    ),
  putConfigsNotificationsEventsEventName: oc
    .route({
      method: 'PUT',
      path: '/configs/notifications/events/{eventName}',
      tags: ['Configs'],
      summary: 'Update Notification Subscription',
      description:
        'The update events service is used to update the callback URL.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter. <br>',
      successStatus: 204,
    })
    .input(
      v.object({
        eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        event: UpdateConfigsNotificationEventSchema,
      }),
    ),
  deleteConfigsNotificationsEventsEventName: oc
    .route({
      method: 'DELETE',
      path: '/configs/notifications/events/{eventName}',
      tags: ['Configs'],
      summary: 'Delete Notification Subscription',
      description: 'The delete events service is used to unsubscribe from an events service.<br>',
      successStatus: 204,
    })
    .input(
      v.object({ eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }),
    ),
  getConfigsPublicKey: oc.route({
    method: 'GET',
    path: '/configs/publicKey',
    tags: ['Configs'],
    summary: 'Get Public Key',
    description:
      'The get public key service provides the public key that should be used to encrypt user credentials while invoking POST /providerAccounts and PUT /providerAccounts endpoints.<br>This service will only work if the PKI (public key infrastructure) feature is enabled for the customer.<br><br><b>Note:</b><li> The key in the response is a string in PEM format.</li><li>This endpoint is not available in the Sandbox environment and it is useful only if the PKI feature is enabled.</li>',
  }),
  getDataExtractsEvents: oc
    .route({
      method: 'GET',
      path: '/dataExtracts/events',
      tags: ['DataExtracts'],
      summary: 'Get Events',
      description:
        'The get extracts events service is used to learn about occurrences of data extract related events. This service currently supports only the DATA_UPDATES event.<br>Passing the event name as DATA_UPDATES provides information about users for whom data has been modified in the system for the specified time range. To learn more, please refer to the <a href="https://developer.yodlee.com/docs/api/1.1/DataExtracts">dataExtracts</a> page.<br>You can retrieve data in increments of no more than 60 minutes over the period of the last 7 days from today\'s date.<br>This service is only invoked with either admin access token or a cobrand session.<br>',
    })
    .input(v.object({ eventName: v.string(), fromDate: v.string(), toDate: v.string() })),
  getDataExtractsUserData: oc
    .route({
      method: 'GET',
      path: '/dataExtracts/userData',
      tags: ['DataExtracts'],
      summary: 'Get userData',
      description:
        'The get user data service is used to get a user\'s modified data for a particular period of time for accounts, transactions, holdings, and provider account information.<br>The time difference between fromDate and toDate fields cannot be more than 60 minutes.<br>By default, pagination is available for the transaction entity in this API. In the first response, the API will retrieve 500 transactions along with other data. The response header will provide a link to retrieve the next set of transactions.<br>In the response body of the first API response, totalTransactionsCount indicates the total number of transactions the API will retrieve for the user.<br>This service is only invoked with either admin access token or a cobrand session.<br/>Refer to <a href="https://developer.yodlee.com/docs/api/1.1/DataExtracts">dataExtracts</a> page for more information.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.</li>',
    })
    .input(v.object({ fromDate: v.string(), loginName: v.string(), toDate: v.string() })),
  getDerivedHoldingSummary: oc
    .route({
      method: 'GET',
      path: '/derived/holdingSummary',
      tags: ['Derived'],
      summary: 'Get Holding Summary',
      description:
        'The get holding summary service is used to get the summary of asset classifications for the user.<br>By default, accounts with status as ACTIVE and TO BE CLOSED will be considered.<br>If the include parameter value is passed as details then a summary with holdings and account information is returned.<br>',
    })
    .input(
      v.object({
        accountIds: v.optional(v.string()),
        classificationType: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    ),
  getDerivedNetworth: oc
    .route({
      method: 'GET',
      path: '/derived/networth',
      tags: ['Derived'],
      summary: 'Get Networth Summary',
      description:
        'The get networth service is used to get the networth for the user.<br>If the include parameter value is passed as details then networth with historical balances is returned. <br>',
    })
    .input(
      v.object({
        accountIds: v.optional(v.string()),
        container: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        include: v.optional(v.string()),
        interval: v.optional(v.string()),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        toDate: v.optional(v.string()),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getDerivedTransactionSummary: oc
    .route({
      method: 'GET',
      path: '/derived/transactionSummary',
      tags: ['Derived'],
      summary: 'Get Transaction Summary',
      description:
        "The transaction summary service provides the summary values of transactions for the given date range by category type, high-level categories, or system-defined categories.<br><br>Yodlee has the transaction data stored for a day, month, year and week per category as per the availability of user's data. If the include parameter value is passed as details, then summary details will be returned depending on the interval passed-monthly is the default.<br><br><b>Notes:</b><ol> <li> Details can be requested for only one system-defined category<li>Passing categoryType is mandatory except when the groupBy value is CATEGORY_TYPE<li>Dates will not be respected for monthly, yearly, and weekly details<li>When monthly details are requested, only the fromDate and toDate month will be respected<li>When yearly details are requested, only the fromDate and toDate year will be respected<li>For weekly data points, details will be provided for every Sunday date available within the fromDate and toDate<li>This service supports the localization feature and accepts locale as a header parameter</li></ol>",
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        categoryId: v.optional(v.string()),
        categoryType: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        groupBy: v.string(),
        include: v.optional(v.string()),
        includeUserCategory: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        toDate: v.optional(v.string()),
      }),
    ),
  getDocuments: oc
    .route({
      method: 'GET',
      path: '/documents',
      tags: ['Documents'],
      summary: 'Get Documents',
      description:
        'The get documents service allows customers to search or retrieve metadata related to documents. <br>The API returns the document as per the input parameters passed. If no date range is provided then all downloaded documents will be retrieved. Details of deleted documents or documents associated to closed providerAccount will not be returned. <br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
    })
    .input(
      v.object({
        Keyword: v.optional(v.string()),
        accountId: v.optional(v.string()),
        docType: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        toDate: v.optional(v.string()),
      }),
    ),
  getDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/documents/{documentId}',
      tags: ['Documents'],
      summary: 'Download a Document',
      description:
        'The get document details service allows consumers to download a document. The document is provided in base64.<br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
    })
    .input(v.object({ documentId: v.string() })),
  deleteDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{documentId}',
      tags: ['Documents'],
      summary: 'Delete Document',
      description:
        'The delete document service allows the consumer to delete a document. The deleted document will not be returned in the get documents API. The HTTP response code is 204 (success without content).<br>Documents can be deleted only if the document related dataset attributes are subscribed.<br>',
      successStatus: 204,
    })
    .input(v.object({ documentId: v.string() })),
  getHoldings: oc
    .route({
      method: 'GET',
      path: '/holdings',
      tags: ['Holdings'],
      summary: 'Get Holdings',
      description:
        'The get holdings service is used to get the list of holdings of a user.<br>Supported holding types can be employeeStockOption, moneyMarketFund, bond, etc. and is obtained using get holding type list service. <br>Asset classifications for the holdings need to be requested through the "include" parameter.<br>Asset classification information for holdings are not available by default, as it is a premium feature.<br>',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        'assetClassification.classificationType': v.optional(v.string()),
        classificationValue: v.optional(v.string()),
        include: v.optional(v.string()),
        providerAccountId: v.optional(v.string()),
      }),
    ),
  getHoldingsAssetClassificationList: oc.route({
    method: 'GET',
    path: '/holdings/assetClassificationList',
    tags: ['Holdings'],
    summary: 'Get Asset Classification List',
    description:
      'The get asset classifications list service is used to get the supported asset classifications. <br>The response includes different classification types like assetClass, country, sector, style, etc. and the values corresponding to each type.<br>',
  }),
  getHoldingsHoldingTypeList: oc.route({
    method: 'GET',
    path: '/holdings/holdingTypeList',
    tags: ['Holdings'],
    summary: 'Get Holding Type List',
    description:
      'The get holding types list service is used to get the supported holding types.<br>The response includes different holding types such as future, moneyMarketFund, stock, etc. and it returns the supported holding types <br>',
  }),
  getHoldingsSecurities: oc
    .route({
      method: 'GET',
      path: '/holdings/securities',
      tags: ['Holdings'],
      summary: 'Get Security Details',
      description:
        'The get security details service is used to get all the security information for the holdings<br>',
    })
    .input(v.object({ holdingId: v.optional(v.string()) })),
  getProviderAccounts: oc
    .route({
      method: 'GET',
      path: '/providerAccounts',
      tags: ['ProviderAccounts'],
      summary: 'Get Provider Accounts',
      description:
        'The get provider accounts service is used to return all the provider accounts added by the user. <br>This includes the failed and successfully added provider accounts.<br>',
    })
    .input(v.object({ include: v.optional(v.string()), providerIds: v.optional(v.string()) })),
  putProviderAccounts: oc
    .route({
      method: 'PUT',
      path: '/providerAccounts',
      tags: ['ProviderAccounts'],
      summary: 'Update Account',
      description:
        'The update account API is used to:<br> <ul><li>Retrieve the latest information for accounts that belong to one providerAccount from the provider site. You must allow at least 15 min between requests.<li>Retrieve the latest information of all the eligible accounts that belong to the user.<li>Data to be retrieved from the provider site can be overridden using datasetName or dataset. If you do pass datasetName, all the datasets that are implicitly configured for the dataset will be retrieved. This action is allowed for single provider account refresh flows only.<li>Check the status of the providerAccount before invoking this API. Do not call this API to trigger any action on a providerAccount when an action is already in progress for the providerAccount.<li>If the customer has subscribed to the REFRESH event notification and invoked this API, relevant notifications will be sent to the customer.<li>A dataset may depend on another dataset for retrieval, so the response will include the requested and dependent datasets.<li>Check all the dataset additional statuses returned in the response because the provider account status is drawn from the dataset additional statuses.<li>Updating preferences using this API will trigger refreshes.<li> The content type has to be passed as application/json for the body parameter.</ul><br>-----------------------------------------------------------------------------------------------------------------------------------------<br><br><b>Update All Eligible Accounts - Notes:</b><br><ul><li>This API will trigger a refresh for all the eligible provider accounts(both OB and credential-based accounts).<li>This API will not refresh closed, inactive, or UAR accounts, or accounts with refreshes in-progress or recently refreshed non-OB accounts.<li>No parameters should be passed to this API to trigger this action.<li>Do not call this API often. Our recommendation is to call this only at the time the user logs in to your app because it can hamper other API calls performance.<li>The response only contains information for accounts that were refreshed. If no accounts are eligible for refresh, no response is returned.</ul>',
    })
    .input(
      v.object({
        providerAccountIds: v.string(),
        aggregationSource: v.optional(v.picklist(['SYSTEM', 'USER'])),
        consentId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
            ),
          ),
        ),
        dataset: v.optional(v.array(ProvidersDatasetSchema)),
        datasetName: v.optional(
          v.array(v.picklist(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'])),
        ),
        field: v.array(FieldSchema),
        preferences: v.optional(ProviderAccountPreferencesSchema),
      }),
    ),
  getProviderAccountsProfile: oc
    .route({
      method: 'GET',
      path: '/providerAccounts/profile',
      tags: ['ProviderAccounts'],
      summary: 'Get User Profile Details',
      description:
        'The get provider accounts profile service is used to return the user profile details that are associated to the provider account. <br>',
    })
    .input(v.object({ providerAccountId: v.optional(v.string()) })),
  getProviderAccountsProviderAccountId: oc
    .route({
      method: 'GET',
      path: '/providerAccounts/{providerAccountId}',
      tags: ['ProviderAccounts'],
      summary: 'Get Provider Account Details',
      description:
        'The get provider account details service is used to learn the status of adding accounts and updating accounts.<br>This service has to be called continuously to know the progress level of the triggered process. This service also provides the MFA information requested by the provider site.<br>When <i>include = credentials</i>, questions is passed as input, the service returns the credentials (non-password values) and questions stored in the Yodlee system for that provider account. <br><br><b>Note:</b> <li>The password and answer fields are not returned in the response.</li>',
    })
    .input(
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
        requestId: v.optional(v.string()),
      }),
    ),
  deleteProviderAccountsProviderAccountId: oc
    .route({
      method: 'DELETE',
      path: '/providerAccounts/{providerAccountId}',
      tags: ['ProviderAccounts'],
      summary: 'Delete Provider Account',
      description:
        'The delete provider account service is used to delete a provider account from the Yodlee system. This service also deletes the accounts that are created in the Yodlee system for that provider account. <br>This service does not return a response. The HTTP response code is 204 (Success with no content).<br>',
    })
    .input(
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putProviderAccountsProviderAccountIdPreferences: oc
    .route({
      method: 'PUT',
      path: '/providerAccounts/{providerAccountId}/preferences',
      tags: ['ProviderAccounts'],
      summary: 'Update Preferences',
      description:
        'This endpoint is used to update preferences like data extracts and auto refreshes without triggering refresh for the providerAccount.<br>Setting isDataExtractsEnabled to false will not trigger data extracts notification and dataExtracts/events will not reflect any data change that is happening for the providerAccount.<br>Modified data will not be provided in the dataExtracts/userData endpoint.<br>Setting isAutoRefreshEnabled to false will not trigger auto refreshes for the provider account.<br>',
      successStatus: 204,
    })
    .input(
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        preferences: v.optional(ProviderAccountPreferencesSchema),
      }),
    ),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      tags: ['Providers'],
      summary: 'Get Providers',
      description:
        'The get provider service is used to get all the providers that are enabled, search a provider service by name or routing number and get popular sites of a region. <br>Searching for a provider using a routing number is applicable only to the USA and Canada regions.<br>The valid values for priority are: <br>   1. cobrand: Returns providers enabled for the cobrand (Default priority)<br>   2. popular: Returns providers popular among users of the customer<br><br>Only the datasets, attributes, and containers that are enabled for the customer will be returned in the response.<br>Input for the dataset$filter should adhere to the following expression:<br><dataset.name>[<attribute.name>.container[<container> OR <container>] OR <attribute.name>.container[<container>]] <br>OR <dataset.name>[<attribute.name> OR <attribute.name>]<br><b>dataset$filter value examples:</b><br>ACCT_PROFILE[FULL_ACCT_NUMBER.container[bank OR investment OR creditCard]]<br>ACCT_PROFILE[FULL_ACCT_NUMBER.container[bank]]<br>BASIC_AGG_DATA[ACCOUNT_DETAILS.container[bank OR investment] OR HOLDINGS.container[bank]] OR ACCT_PROFILE[FULL_ACCT_NUMBER.container[bank]]<br>BASIC_AGG_DATA<br>BASIC_AGG_DATA OR ACCT_PROFILE<br>BASIC_AGG_DATA [ ACCOUNT_DETAILS OR HOLDINGS ]<br>BASIC_AGG_DATA [ ACCOUNT_DETAILS] OR DOCUMENT <br>BASIC_AGG_DATA [ BASIC_ACCOUNT_INFO OR ACCOUNT_DETAILS ] <br><br>The fullAcountNumberFields is specified to filter the providers that have paymentAccountNumber or unmaskedAccountNumber support in the FULL_ACCT_NUMBER dataset attribute.<br><b>Examples for usage of fullAccountNumberFields </b><br>dataset$filter=ACCT_PROFILE[ FULL_ACCT_NUMBER.container [ bank ]] &amp; fullAccountNumberFields=paymentAccountNumber<br>dataset$filter=ACCT_PROFILE[ FULL_ACCT_NUMBER.container [ bank ]] &amp; fullAccountNumberFields=unmaskedAccountNumber<br>dataset$filter=ACCT_PROFILE[ FULL_ACCT_NUMBER.container [ bank ]] &amp; fullAccountNumberFields=unmaskedAccountNumber,paymentAccountNumber<br><br>The skip and top parameters are used for pagination. In the skip and top parameters, pass the number of records to be skipped and retrieved, respectively.<br>The response header provides the links to retrieve the next and previous set of transactions.<br><br><b>Note:</b> <ol><li>In a product flow involving user interaction, Yodlee recommends invoking this service with filters.<li>Without filters, the service may perform slowly as it takes a few minutes to return data in the response.<li>The AuthParameter appears in the response only in case of token-based aggregation sites.<li>The pagination feature only applies when the priority parameter is set as cobrand. If no values are provided in the skip and top parameters, the API will only return the first 500 records.<li>This service supports the localization feature and accepts locale as a header parameter.<li>The capability has been deprecated in query parameter and response.</li></ol>',
    })
    .input(
      v.object({
        capability: v.optional(v.string()),
        dataset$filter: v.optional(v.string()),
        fullAccountNumberFields: v.optional(v.string()),
        institutionId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        name: v.optional(v.string()),
        priority: v.optional(v.string()),
        providerId: v.optional(v.string()),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getProvidersCount: oc
    .route({
      method: 'GET',
      path: '/providers/count',
      tags: ['Providers'],
      summary: 'Get Providers Count',
      description:
        'The count service provides the total number of providers that get returned in the GET /providers depending on the input parameters passed.<br>If you are implementing pagination for providers, call this endpoint before calling GET /providers to know the number of providers that are returned for the input parameters passed.<br>The functionality of the input parameters remains the same as that of the GET /providers endpoint<br><br><b>Note:</b> <li>The capability has been deprecated in the query parameter.</li>',
    })
    .input(
      v.object({
        capability: v.optional(v.string()),
        dataset$filter: v.optional(v.string()),
        fullAccountNumberFields: v.optional(v.string()),
        name: v.optional(v.string()),
        priority: v.optional(v.string()),
      }),
    ),
  getProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}',
      tags: ['Providers'],
      summary: 'Get Provider Details',
      description:
        "The get provider detail service is used to get detailed information including the login form for a provider.<br>The response is a provider object that includes information such as name of the provider, <br>provider's base URL, a list of containers supported by the provider, the login form details of the provider, etc.<br>Only enabled datasets, attributes and containers gets returned in the response.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.<li>The capability has been deprecated in the response.",
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getStatements: oc
    .route({
      method: 'GET',
      path: '/statements',
      tags: ['Statements'],
      summary: 'Get Statements',
      description:
        'The statements service is used to get the list of statement related information. <br>By default, all the latest statements of active and to be closed accounts are retrieved for the user. <br>Certain sites do not have both a statement date and a due date. When a fromDate is passed as an input, all the statements that have the due date on or after the passed date are retrieved. <br>For sites that do not have the due date, statements that have the statement date on or after the passed date are retrieved. <br>The default value of "isLatest" is true. To retrieve historical statements isLatest needs to be set to false.<br>',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        container: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        isLatest: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    ),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description:
        "The Transaction service is used to get a list of transactions for a user.<br>By default, this service returns the last 30 days of transactions from today's date.<br>The keyword parameter performs a contains search on the original, consumer, and simple description attributes, replace the special characters #, &, and + with percent-encoding values %23, %26, and %2B respectively. Eg: for -Debit# , pass the input as -Debit%23.<br>Values for categoryId parameter can be fetched from get transaction category list service.<br> The categoryId is used to filter transactions based on system-defined category as well as user-defined category.<br>User-defined categoryIds should be provided in the filter with the prefix ''U''. E.g. U10002<br>The skip and top parameters are used for pagination. In the skip and top parameters pass the number of records to be skipped and retrieved, respectively. The response header provides the links to retrieve the next and previous set of transactions.<br>Double quotes in the merchant name will be prefixed by backslashes (&#92;) in the response, e.g. Toys \"R\" Us. <br>sourceId is a unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts. Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.<br><br><b>Note</b><li> <a href=\"https://developer.yodlee.com/docs/api/1.1/Transaction_Data_Enrichment\">TDE</a> is made available for bank and card accounts and for the US market only.The address field in the response is available only when the TDE key is turned on.<li>The pagination feature is available by default. If no values are passed in the skip and top parameters, the API will only return the first 500 transactions.<li>This service supports the localization feature and accepts locale as a header parameter.<br>",
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        baseType: v.optional(v.string()),
        categoryId: v.optional(v.string()),
        categoryType: v.optional(v.string()),
        container: v.optional(v.string()),
        detailCategoryId: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        highLevelCategoryId: v.optional(v.string()),
        keyword: v.optional(v.string()),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        toDate: v.optional(v.string()),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        type: v.optional(v.string()),
      }),
    ),
  getTransactionsCategories: oc.route({
    method: 'GET',
    path: '/transactions/categories',
    tags: ['Transactions'],
    summary: 'Get Transaction Category List',
    description:
      'The categories service returns the list of available transaction categories.<br>High level category is returned in the response only if it is opted by the customer.<br>When invoked by passing the cobrand session or admin access token, this service returns the supported transaction categories at the cobrand level. <br>When invoked by passing the cobrand session and the user session or user access token, this service returns the transaction categories <br>along with user-defined categories.<br>Double quotes in the user-defined category name will be prefixed by backslashes (&#92;) in the response, <br>e.g. Toys "R" Us.<br/>Source and id are the primary attributes of the category entity.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.</li>',
  }),
  postTransactionsCategories: oc
    .route({
      method: 'POST',
      path: '/transactions/categories',
      tags: ['Transactions'],
      summary: 'Create Category',
      description:
        'The create transaction categories service is used to create user-defined categories for a system-defined category.<br>The parentCategoryId is the system-defined category id.This can be retrieved using get transaction categories service.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 201 (Created successfully).<br>',
      successStatus: 201,
      successDescription: 'Created Successfully',
    })
    .input(TransactionCategoryRequestSchema),
  putTransactionsCategories: oc
    .route({
      method: 'PUT',
      path: '/transactions/categories',
      tags: ['Transactions'],
      summary: 'Update Category',
      description:
        'The update transaction categories service is used to update the transaction category name<br>for a high level category, a system-defined category and a user-defined category.<br>The renamed category can be set back to the original name by passing an empty string for categoryName.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 204 (Success without content).<br>',
      successStatus: 204,
      successDescription: 'Updated Successfully',
    })
    .input(UpdateCategoryRequestSchema),
  getTransactionsCategoriesRules: oc.route({
    method: 'GET',
    path: '/transactions/categories/rules',
    tags: ['Transactions'],
    summary: 'Get Transaction Categorization Rules',
    description:
      'The get transaction categorization rule service is used to get all the categorization rules.<br>',
    deprecated: true,
  }),
  postTransactionsCategoriesRules: oc
    .route({
      method: 'POST',
      path: '/transactions/categories/rules',
      tags: ['Transactions'],
      summary: 'Create or Run Transaction Categorization Rule',
      description:
        'The Create or Run Transaction Categorization Rule endpoint is used to: <br>Create transaction categorization rules for both system and user-defined categories.<br>Run all the transaction categorization rules to categorize transactions by calling the endpoint with action=run as the query parameter. <br><br>The input body parameters to create transaction categorization rules follow:<br>     categoryId - This field is mandatory and numeric<br>     priority - This field is optional and numeric. Priority decides the order in which the rule gets applied on transactions.<br>     ruleClause - This field is mandatory and should contain at least one rule<br>     field - The value can be description or amount<br><br>       If the field value is description then,<br>         1. operation - value can be stringEquals or stringContains<br>         2. value - value should be min of 3 and max of 50 characters<br><br>       If the field value is amount then, <br>         1. operation - value can be numberEquals, numberLessThan, numberLessThanEquals, numberGreaterThan or numberGreaterThanEquals<br>         2. value - min value 0 and a max value of 99999999999.99 is allowed<br>The HTTP response code is 201 (Created Successfully).',
      successStatus: 201,
      successDescription: 'Created Successfully',
    })
    .input(v.object({ action: v.optional(v.string()), ruleParam: v.optional(v.string()) })),
  postTransactionsCategoriesRulesRuleId: oc
    .route({
      method: 'POST',
      path: '/transactions/categories/rules/{ruleId}',
      tags: ['Transactions'],
      summary: 'Run Transaction Categorization Rule',
      description:
        'The run transaction categorization rule service is used to run a rule on transactions, to categorize the transactions.<br>The HTTP response code is 204 (Success with no content).<br>',
      successStatus: 204,
      successDescription: 'Run Successfully',
    })
    .input(
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        action: v.optional(v.literal('run'), 'run'),
      }),
    ),
  putTransactionsCategoriesRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/transactions/categories/rules/{ruleId}',
      tags: ['Transactions'],
      summary: 'Update Transaction Categorization Rule',
      description:
        'The update transaction categorization rule service is used to update a categorization rule for both system-defined category as well as user-defined category.<br>ruleParam JSON input should be as explained in the create transaction categorization rule service.<br>The HTTP response code is 204 (Success without content).<br>',
      successStatus: 204,
      successDescription: 'Updated Successfully',
    })
    .input(
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        rule: TransactionCategorizationRuleInfoSchema,
      }),
    ),
  deleteTransactionsCategoriesRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/categories/rules/{ruleId}',
      tags: ['Transactions'],
      summary: 'Delete Transaction Categorization Rule',
      description:
        'The delete transaction categorization rule service is used to delete the given user-defined transaction categorization rule for both system-defined category as well as user-defined category.<br>This will delete all the corresponding rule clauses associated with the rule.<br>The HTTP response code is 204 (Success without content).<br>',
      successStatus: 204,
      successDescription: 'Deleted Successfully',
    })
    .input(
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getTransactionsCategoriesTxnRules: oc.route({
    method: 'GET',
    path: '/transactions/categories/txnRules',
    tags: ['Transactions'],
    summary: 'Get Transaction Categorization Rules',
    description:
      'The get transaction categorization rule service is used to get all the categorization rules.<br>',
  }),
  deleteTransactionsCategoriesCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/categories/{categoryId}',
      tags: ['Transactions'],
      summary: 'Delete Category',
      description:
        'The delete transaction categories service is used to delete the given user-defined category.<br>The HTTP response code is 204 (Success without content).<br>',
      successStatus: 204,
      successDescription: 'Deleted Successfully',
    })
    .input(
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getTransactionsCount: oc
    .route({
      method: 'GET',
      path: '/transactions/count',
      tags: ['Transactions'],
      summary: 'Get Transactions Count',
      description:
        'The count service provides the total number of transactions for a specific user depending on the input parameters passed.<br>If you are implementing pagination for transactions, call this endpoint before calling GET /transactions to know the number of transactions that are returned for the input parameters passed.<br>The functionality of the input parameters remains the same as that of the GET /transactions endpoint.<br>',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        baseType: v.optional(v.string()),
        categoryId: v.optional(v.string()),
        categoryType: v.optional(v.string()),
        container: v.optional(v.string()),
        detailCategoryId: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        highLevelCategoryId: v.optional(v.string()),
        keyword: v.optional(v.string()),
        toDate: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
  putTransactionsTransactionId: oc
    .route({
      method: 'PUT',
      path: '/transactions/{transactionId}',
      tags: ['Transactions'],
      summary: 'Update Transaction',
      description:
        'The update transaction service is used to update the category,consumer description, memo for a transaction.<br>The HTTP response code is 204 (Success without content).<br>',
      successStatus: 204,
      successDescription: 'Updated Successfully',
    })
    .input(
      v.object({
        transactionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        transaction: UpdateTransactionSchema,
      }),
    ),
  getUser: oc.route({
    method: 'GET',
    path: '/user',
    tags: ['User'],
    summary: 'Get User Details',
    description:
      'The get user details service is used to get the user profile information and the application preferences set at the time of user registration.<br>',
  }),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['User'],
      summary: 'Update User Details',
      description:
        'The update user details service is used to update user details like name, address, currency preference, etc.<br>Currency provided in the input will be respected in the <a href="https://developer.yodlee.com/api-reference#tag/Derived">derived</a> services and the amount fields in the response will be provided in the preferred currency.<br>The HTTP response code is 204 (Success without content). <br>',
      successStatus: 204,
    })
    .input(UpdateUserRequestSchema),
  getUserAccessTokens: oc
    .route({
      method: 'GET',
      path: '/user/accessTokens',
      tags: ['User'],
      summary: 'Get Access Tokens',
      description:
        'The Get Access Tokens service is used to retrieve the access tokens for the application id(s) provided.<br>URL in the response can be used to launch the application for which token is requested.<br><br><b>Note:</b> <li>This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
    })
    .input(v.object({ appIds: v.string() })),
  postUserLogout: oc.route({
    method: 'POST',
    path: '/user/logout',
    tags: ['User'],
    summary: 'User Logout',
    description:
      '<b>Deprecated</b>: This endpoint is deprecated for API Key-based authentication. The user logout service allows the user to log out of the application.<br>The service does not return a response body. The HTTP response code is 204 (Success with no content).<br>',
    successStatus: 204,
    successDescription: 'Logout successful',
  }),
  postUserRegister: oc
    .route({
      method: 'POST',
      path: '/user/register',
      tags: ['User'],
      summary: 'Register User',
      description:
        'The register user service is used to register a user in Yodlee.<br>The loginName cannot include spaces and must be between 3 and 150 characters.<br>locale passed must be one of the supported locales for the customer. <br>Currency provided in the input will be respected in the derived services and the amount fields in the response will be provided in the preferred currency.<br>userParam is accepted as a body parameter. <br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter.</li>',
      successDescription: 'Login Successful',
    })
    .input(UserRequestSchema),
  postUserSamlLogin: oc
    .route({
      method: 'POST',
      path: '/user/samlLogin',
      tags: ['User'],
      summary: 'Saml Login',
      description:
        "The SAML login service is used to authenticate system users with a SAML response.<br>A new user will be created with the input provided if that user isn't already in the system.<br>For existing users, the system will make updates based on changes or new information.<br>When authentication is successful, a user session token is returned.<br><br><b>Note:</b> <li>The content type has to be passed as application/x-www-form-urlencoded. <li>issuer, source and samlResponse should be passed as body parameters.</li>",
    })
    .input(
      v.object({ issuer: v.string(), samlResponse: v.string(), source: v.optional(v.string()) }),
    ),
  deleteUserUnregister: oc.route({
    method: 'DELETE',
    path: '/user/unregister',
    tags: ['User'],
    summary: 'Delete User',
    description:
      'The delete user service is used to delete or unregister a user from Yodlee. <br>Once deleted, the information related to the users cannot be retrieved. <br>The HTTP response code is 204 (Success without content)<br>',
    successStatus: 204,
  }),
  getVerification: oc
    .route({
      method: 'GET',
      path: '/verification',
      tags: ['Verification'],
      summary: 'Get Verification Status',
      description:
        'The get verification status service is used to retrieve the verification status of all accounts for which the MS or CDV process has been initiated.<br>For the MS process, the account details object returns the aggregated information of the verified accounts. For the CDV process, the account details object returns the user provided account information.<br>',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        providerAccountId: v.optional(v.string()),
        verificationType: v.optional(v.string()),
      }),
    ),
  postVerification: oc
    .route({
      method: 'POST',
      path: '/verification',
      tags: ['Verification'],
      summary: 'Initiaite Matching Service and Challenge Deposit',
      description:
        "The post verification service is used to initiate the matching service (MS) and the challenge deposit account verification (CDV) process to verify account ownership.<br>The MS and CDV process can verify ownership of only bank accounts (i.e., checking and savings).<br>The MS verification can be initiated only for an already aggregated account or a providerAccount.<br>The prerequisite for the MS verification process is to request the ACCT_PROFILE dataset with the HOLDER_NAME attribute.<br>In the MS verification process, a string-match of the account holder name with the registered user name is performed instantaneously. You can contact the Yodlee CustomerCare to configure the full name or only the last name match.<br>Once the CDV process is initiated Yodlee will post the microtransaction (i.e., credit and debit) in the user's account. The CDV process takes 2 to 3 days to complete as it requires the user to provide the microtransaction details.<br>The CDV process is currently supported only in the United States.<br>The verificationId in the response can be used to track the verification request.<br><br><b>Notes:</b><li>This endpoint cannot be used to test the CDV functionality in the developer sandbox or test environment. You will need a money transmitter license to implement the CDV functionality and also require the Yodlee Professional Services team's assistance to set up a dedicated environment.",
    })
    .input(VerificationRequestSchema),
  putVerification: oc
    .route({
      method: 'PUT',
      path: '/verification',
      tags: ['Verification'],
      summary: 'Verify Challenge Deposit',
      description:
        "The put verification service is used to complete the challenge deposit verification (CDV) process.<br>This service is used only by the customer of CDV flow.<br>In the CDV process, the user-provided microtransaction details (i.e., credit and debit) is matched against the microtransactions posted by Yodlee. For a successful verification of the account's ownership both the microtransaction details should match.<br>The CDV process is currently supported only in the United States.<br><br><b>Notes:</b><ul><li>This endpoint cannot be used to test the CDV functionality in the developer sandbox or test environment. You will need a money transmitter license to implement the CDV functionality and also require the Yodlee Professional Services team's assistance to set up a dedicated environment.</li></ul>",
    })
    .input(UpdateVerificationRequestSchema),
  postVerifyAccountProviderAccountId: oc
    .route({
      method: 'POST',
      path: '/verifyAccount/{providerAccountId}',
      tags: ['Verify Account'],
      summary: 'Verify Accounts Using Transactions',
      description:
        "The verify account service is used to verify the account's ownership by  matching the transaction details with the accounts aggregated for the user.<br><ul><li>If a match is identified, the service returns details of all the accounts along with the matched transaction's details.<li>If no transaction match is found, an empty response will be returned.<li>A maximum of 5 transactionCriteria can be passed in a request.<li>The baseType, date, and amount parameters should mandatorily be passed.<li>The optional dateVariance parameter cannot be more than 7 days. For example, +7, -4, or +/-2.<li>Pass the container or accountId parameters for better performance.<li>This service supports the localization feature and accepts locale as a header parameter.</li></ul>",
    })
    .input(
      v.object({
        providerAccountId: v.string(),
        accountId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        container: v.optional(
          v.picklist([
            'bank',
            'creditCard',
            'investment',
            'insurance',
            'loan',
            'reward',
            'realEstate',
            'otherAssets',
            'otherLiabilities',
          ]),
        ),
        transactionCriteria: v.array(VerifyTransactionCriteriaSchema),
      }),
    ),
}
