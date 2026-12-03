import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessResponseSchema,
  AccessTokenSchema,
  DeviceAccessTokenSchema,
  DeviceAuthorizationCodeResponseSchema,
  DeviceAuthorizationCodeSchema,
  DocTypeResponseSchema,
  FileUploadResponseSchema,
  IssuerResponseSchema,
  RefreshTokenSchema,
  SearchParametersResponseSchema,
} from '../components'

export const getOauth21Authorize = os
  .route({
    method: 'GET',
    path: '/oauth2/1/authorize',
    tags: ['Authorization'],
    summary: 'Get Authorization Code',
    description:
      "Call to this API starts authorization flow using OAuth 2.0 protocol. This isn't an API call—it's a DigiLocker web page that lets the user sign in to DigiLocker and authorize your application to access user’s data. After the user decides whether or not to authorize your app, they will be redirected to the redirect link provided by your application.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      'client_id?': type('string'),
      response_type: type('string'),
      redirect_uri: type('string'),
      state: type('string'),
      'Code_challenge?': type({ 'parameter?': "'Base64URL' | 'SHA256'" }),
      'Code_challenge_method?': type({ 'parameter?': "'S256'" }),
      'dl_flow?': type('string'),
      'Verified_mobile?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'details?': type({
        access_token: 'string',
        expires_in: 'number.integer',
        scope: 'string',
        token_type: 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21Code = os
  .route({
    method: 'POST',
    path: '/oauth2/1/code',
    tags: ['Authorization API'],
    summary: 'Get Device Code',
    description:
      'The client device calls the DigiLocker API to get the device code by providing the client_id issued to the device OEM and either the username or the mobile number of the user. DigiLocker responds with a device code and then sends an OTP on the mobile number and email address associated with the user’s account. The masked mobile number and email address is also sent in response. The device should use these values to notify the users about the mobile and email address on which the OTP has been sent.',
    successDescription: 'successful operation',
  })
  .input(DeviceAuthorizationCodeSchema)
  .output(DeviceAuthorizationCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21FileUpload = os
  .route({
    method: 'POST',
    path: '/oauth2/1/file/upload',
    tags: ['File APIs'],
    summary: 'Upload file to locker',
    description:
      'This API can be used to save/upload a file to uploaded documents in DigiLocker. The allowed file types are JPG, JPEG, PNG and PDF. The file size must not exceed 10MB.',
    successDescription: 'successful operation',
  })
  .output(FileUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21FileUri = os
  .route({
    method: 'GET',
    path: '/oauth2/1/file/{uri}',
    tags: ['File APIs'],
    summary: 'Get File from URI',
    description:
      'Returns a file from URI. This API can be used to fetch both issued document and uploaded document.',
    successDescription: 'successful operation',
  })
  .input(type({ uri: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21Files = os
  .route({
    method: 'GET',
    path: '/oauth2/1/files/',
    tags: ['File APIs'],
    summary: 'Get List of Self Uploaded Documents',
    description:
      'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      directory: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      items: type(
        type(
          type({
            date: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            description: 'string',
            id: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuer: 'string',
            mime: 'string',
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            parent: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            size: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            uri: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21FilesIssued = os
  .route({
    method: 'GET',
    path: '/oauth2/1/files/issued',
    tags: ['File APIs'],
    summary: 'Issued Documents',
    description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'details?': type({
        date: type('string').describe(
          'This contains the date on which the certificate was last modified in DigiLocker.',
        ),
        description: type('string').describe(
          'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
        ),
        doctype: type('string').describe(
          'A 5 character unique document type provided by DigiLocker.',
        ),
        issuer: type('string').describe('The name of the issuer.'),
        issuerid: type('string').describe('Unique DigiLocker issuer id as mentioned in the URI.'),
        mime: type('string').describe(
          'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
        ),
        name: type('string').describe('The name of the certificate.'),
        parent: type('string').describe('This will be blank.'),
        size: type('string').describe('This will be blank.'),
        type: type('string').describe('String file.'),
        uri: type('string').describe(
          'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21FilesId = os
  .route({
    method: 'GET',
    path: '/oauth2/1/files/{id}',
    tags: ['File APIs'],
    summary: 'Get List of Self Uploaded Documents',
    description:
      'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'details?': type({
        date: type('string').describe(
          'This contains the date of file upload in case of self uploaded documents',
        ),
        description: type('string').describe(
          'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
        ),
        id: type('number.integer').describe('The id if this item is a folder.'),
        issuer: type('string').describe(
          'The name of the issuer. This is blank in case of uploaded documents and folders.',
        ),
        mime: type('string').describe(
          'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
        ),
        name: type('string').describe('The name of the file or folder.'),
        parent: type('string').describe('The id of the parent folder.'),
        size: type('string').describe('Size of file or folder.'),
        type: type('string').describe('String dir for folder and string file for file.'),
        uri: type('string').describe(
          'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21PullDoctype = os
  .route({
    method: 'POST',
    path: '/oauth2/1/pull/doctype',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Get List of Documents Provided by an Issuer',
    description:
      'Returns a list of documents/certificates issued by an issuer organization registered with DigiLocker.',
    successDescription: 'successful operation',
  })
  .output(DocTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21PullIssuers = os
  .route({
    method: 'POST',
    path: '/oauth2/1/pull/issuers',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Get List of Issuers',
    description: 'Returns the list of issuers registered with DigiLocker.',
    successDescription: 'successful operation',
  })
  .output(IssuerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21PullParameters = os
  .route({
    method: 'POST',
    path: '/oauth2/1/pull/parameters',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Get Search Parameters for a Document',
    description:
      'Returns a list of parameters required to search a document/certificate of an issuer organization registered with DigiLocker. These parameters are used to pull a document from issuer’s repository using Pull Document API mentioned in subsequent section.',
    successDescription: 'successful operation',
  })
  .output(SearchParametersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21PullPulldocument = os
  .route({
    method: 'POST',
    path: '/oauth2/1/pull/pulldocument',
    tags: ['File APIs'],
    summary: 'Pull Document',
    description:
      'This API allows a client application to search a document/certificate from issuer’s repository using the parameters provided by a user. The searched document is saved in user’s issued document section of DigiLocker if the search is successful.',
    successDescription: 'successful operation',
  })
  .output(type({ 'details?': type({ uri: 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21Revoke = os
  .route({
    method: 'POST',
    path: '/oauth2/1/revoke',
    tags: ['Token Revocation API'],
    summary: 'Revoke Token.',
    description:
      'Client applications can revoke a previously obtained refresh or access token when it is no longer needed. This is done by making a request to the token revocation endpoint. DigiLocker will invalidate the specified token and, if applicable, other tokens based on the same authorisation grant. This API may be used to sign out a user from DigiLocker. This API will work for server based web applications, mobile application and limited input devices.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      token: type('string').describe('The token that needs to be revoked.'),
      'token_type_hint?': type("'refresh_token' | 'access_token'").describe(
        'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth21Token = os
  .route({
    method: 'POST',
    path: '/oauth2/1/token',
    tags: ['Authorization'],
    summary: 'Get Access Token',
    description:
      "This endpoint only applies to apps using the authorization code flow. An app calls this endpoint to acquire a bearer token once the user has authorized the app. Calls to /oauth2/1/token need to be authenticated using the app's key and secret. These can either be passed as application/x-www-form-urlencoded POST parameters (see parameters below) or via HTTP basic authentication. If basic authentication is used, the app key should be provided as the username, and the app secret should be provided as the password.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      'Get access token using authorization code?': AccessTokenSchema,
      'Get access token using device code and OTP?': DeviceAccessTokenSchema,
      'Get access token using refresh token?': RefreshTokenSchema,
    }),
  )
  .output(AccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21User = os
  .route({
    method: 'GET',
    path: '/oauth2/1/user',
    tags: ['Account Detail API'],
    summary: 'Get User Details',
    description:
      'Client applications can call this API to get the DigiLocker Id, name, date of birth and gender of the account holder. An access token is required to call this API. The API will return the user details of the account with which the access token is linked. It is strongly recommended that the API can be called by client application only once after acquiring the access token. Since the user details do not change, the client application may store the values and use them when necessary than calling this API repeatedly.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'details?': type({
        digilockerid: type('string').describe(
          'A unique 36 character DigiLocker Id of the user account.',
        ),
        dob: type('string').describe(
          'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
        ),
        'eaadhar?': type("'Y' | 'N'").describe(
          'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
        ),
        gender: type("'M' | 'F' | 'T'").describe(
          'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
        ),
        name: type('string').describe('The name of the user as registered with DigiLocker.'),
        eaadhaar: 'unknown',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth21XmlUri = os
  .route({
    method: 'GET',
    path: '/oauth2/1/xml/{uri}',
    tags: ['File APIs'],
    summary: 'Get Certificate Data in XML Format from URI',
    description:
      'Returns the certificate data in machine readable XML format for a URI. This API can be used to only for issued documents. The XML data may not be available for all documents. If the XML data is available for a particular document, the mime parameter in Get List of Issued Documents API will contain application/xml. Please refer to Digital Locker XML Certificate Formats for more details of XML formats of various documents.',
    successDescription: 'successful operation',
  })
  .input(type({ uri: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth22FilesIssued = os
  .route({
    method: 'GET',
    path: '/oauth2/2/files/issued',
    tags: ['File APIs'],
    summary: 'Issued Documents',
    description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      items: type(
        type(
          type({
            date: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            description: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            doctype: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuer: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuerid: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'mime?': type(type({})).array(),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            parent: 'string',
            size: 'string',
            type: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            uri: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      resource: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth22XmlEaadhaar = os
  .route({
    method: 'GET',
    path: '/oauth2/2/xml/eaadhaar',
    tags: ['File APIs'],
    summary: 'Get e-Aadhaar Data in XML Format',
    description: 'Returns e-Aadhaar data in XML format for the account.',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
