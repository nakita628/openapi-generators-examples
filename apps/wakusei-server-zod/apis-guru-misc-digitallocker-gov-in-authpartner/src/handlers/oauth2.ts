import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      client_id: z.string().exactOptional(),
      response_type: z.string(),
      redirect_uri: z.string(),
      state: z.string(),
      Code_challenge: z
        .object({ parameter: z.enum(['Base64URL', 'SHA256']).exactOptional() })
        .meta({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] })
        .exactOptional(),
      Code_challenge_method: z
        .object({ parameter: z.literal('S256').exactOptional() })
        .exactOptional(),
      dl_flow: z.string().exactOptional(),
      Verified_mobile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      details: z
        .object({
          access_token: z.string(),
          expires_in: z.int(),
          scope: z.string(),
          token_type: z.string(),
        })
        .exactOptional(),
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
  .input(z.object({ uri: z.string() }))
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
    z.object({
      directory: z.string().min(1),
      items: z
        .array(
          z.object({
            date: z.string().min(1),
            description: z.string(),
            id: z
              .string()
              .min(1)
              .meta({ examples: [189079894] }),
            issuer: z.string(),
            mime: z.string(),
            name: z.string().min(1),
            parent: z.string().min(1),
            size: z.string().min(1),
            type: z.string().min(1),
            uri: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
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
    z.object({
      details: z
        .object({
          date: z
            .string()
            .meta({
              description:
                'This contains the date on which the certificate was last modified in DigiLocker.',
              examples: ['2015-05-12T15:50:38Z'],
            }),
          description: z
            .string()
            .meta({
              description:
                'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
              examples: ['Class XII Marksheet'],
            }),
          doctype: z
            .string()
            .meta({
              description: 'A 5 character unique document type provided by DigiLocker.',
              examples: ['HSCER'],
            }),
          issuer: z.string().meta({ description: 'The name of the issuer.', examples: ['CBSE'] }),
          issuerid: z
            .string()
            .meta({
              description: 'Unique DigiLocker issuer id as mentioned in the URI.',
              examples: ['in.gov.cbse'],
            }),
          mime: z
            .string()
            .meta({
              description:
                'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
              examples: ['application/pdf'],
            }),
          name: z
            .string()
            .meta({
              description: 'The name of the certificate.',
              examples: ['Class XII Marksheet'],
            }),
          parent: z.string().meta({ description: 'This will be blank.', examples: [' '] }),
          size: z.string().meta({ description: 'This will be blank.', examples: [' '] }),
          type: z.string().meta({ description: 'String file.', examples: ['file'] }),
          uri: z
            .string()
            .meta({
              description:
                'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
              examples: ['in.gov.cbse-HSCER-201412345678'],
            }),
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      details: z
        .object({
          date: z
            .string()
            .meta({
              description:
                'This contains the date of file upload in case of self uploaded documents',
              examples: ['2015-05-12T15:50:38Z'],
            }),
          description: z
            .string()
            .meta({
              description:
                'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
              examples: [''],
            }),
          id: z.int().meta({ description: 'The id if this item is a folder.', examples: ['5678'] }),
          issuer: z
            .string()
            .meta({
              description:
                'The name of the issuer. This is blank in case of uploaded documents and folders.',
              examples: [''],
            }),
          mime: z
            .string()
            .meta({
              description:
                'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
              examples: [''],
            }),
          name: z
            .string()
            .meta({ description: 'The name of the file or folder.', examples: ['My Documents'] }),
          parent: z
            .string()
            .meta({ description: 'The id of the parent folder.', examples: ['1234'] }),
          size: z.string().meta({ description: 'Size of file or folder.', examples: ['366481'] }),
          type: z
            .string()
            .meta({
              description: 'String dir for folder and string file for file.',
              examples: ['dir'],
            }),
          uri: z
            .string()
            .meta({
              description:
                'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
              examples: [''],
            }),
        })
        .exactOptional(),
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
  .output(z.object({ details: z.object({ uri: z.string() }).exactOptional() }))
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
    z.object({
      token: z.string().meta({ description: 'The token that needs to be revoked.' }),
      token_type_hint: z
        .enum(['refresh_token', 'access_token'])
        .meta({
          description:
            'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        })
        .exactOptional(),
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
    z.object({
      'Get access token using authorization code': AccessTokenSchema.exactOptional(),
      'Get access token using device code and OTP': DeviceAccessTokenSchema.exactOptional(),
      'Get access token using refresh token': RefreshTokenSchema.exactOptional(),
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
    z.object({
      details: z
        .looseObject({
          digilockerid: z
            .string()
            .meta({
              description: 'A unique 36 character DigiLocker Id of the user account.',
              examples: ['123e4567-e89b-12d3-a456-426655440000'],
            }),
          dob: z
            .string()
            .meta({
              description:
                'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
              examples: ['31121970'],
            }),
          eaadhar: z
            .enum(['Y', 'N'])
            .meta({
              description:
                'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
            })
            .exactOptional(),
          gender: z
            .enum(['M', 'F', 'T'])
            .meta({
              description:
                'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
            }),
          name: z
            .string()
            .meta({
              description: 'The name of the user as registered with DigiLocker.',
              examples: ['Sunil Kumar'],
            }),
        })
        .refine((val) => ['eaadhaar'].every((key) => key in val))
        .exactOptional(),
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
  .input(z.object({ uri: z.string() }))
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
    z.object({
      items: z
        .array(
          z.object({
            date: z.string().min(1),
            description: z.string().min(1),
            doctype: z.string().min(1),
            issuer: z.string().min(1),
            issuerid: z.string().min(1),
            mime: z.array(z.object({})).exactOptional(),
            name: z.string().min(1),
            parent: z.string(),
            size: z.string(),
            type: z.string().min(1),
            uri: z.string().min(1),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      resource: z.string().min(1),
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
