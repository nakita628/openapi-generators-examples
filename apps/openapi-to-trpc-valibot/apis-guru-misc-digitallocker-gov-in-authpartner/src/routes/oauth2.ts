import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth21Authorize: t.procedure
    .input(
      v.object({
        client_id: v.optional(v.string()),
        response_type: v.string(),
        redirect_uri: v.string(),
        state: v.string(),
        Code_challenge: v.optional(
          v.pipe(
            v.partial(v.object({ parameter: v.picklist(['Base64URL', 'SHA256']) })),
            v.metadata({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] }),
          ),
        ),
        Code_challenge_method: v.optional(v.partial(v.object({ parameter: v.literal('S256') }))),
        dl_flow: v.optional(v.string()),
        Verified_mobile: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          details: v.object({
            access_token: v.string(),
            expires_in: v.pipe(v.number(), v.integer()),
            scope: v.string(),
            token_type: v.string(),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Code: t.procedure
    .input(DeviceAuthorizationCodeSchema)
    .output(DeviceAuthorizationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21FileUpload: t.procedure.output(FileUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth21FileUri: t.procedure.input(v.object({ uri: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth21Files: t.procedure
    .output(
      v.object({
        directory: v.pipe(v.string(), v.minCodePoints(1)),
        items: v.pipe(
          v.array(
            v.object({
              date: v.pipe(v.string(), v.minCodePoints(1)),
              description: v.string(),
              id: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [189079894] }),
              ),
              issuer: v.string(),
              mime: v.string(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              parent: v.pipe(v.string(), v.minCodePoints(1)),
              size: v.pipe(v.string(), v.minCodePoints(1)),
              type: v.pipe(v.string(), v.minCodePoints(1)),
              uri: v.string(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesIssued: t.procedure
    .output(
      v.partial(
        v.object({
          details: v.object({
            date: v.pipe(
              v.string(),
              v.description(
                'This contains the date on which the certificate was last modified in DigiLocker.',
              ),
              v.metadata({ examples: ['2015-05-12T15:50:38Z'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description(
                'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
              ),
              v.metadata({ examples: ['Class XII Marksheet'] }),
            ),
            doctype: v.pipe(
              v.string(),
              v.description('A 5 character unique document type provided by DigiLocker.'),
              v.metadata({ examples: ['HSCER'] }),
            ),
            issuer: v.pipe(
              v.string(),
              v.description('The name of the issuer.'),
              v.metadata({ examples: ['CBSE'] }),
            ),
            issuerid: v.pipe(
              v.string(),
              v.description('Unique DigiLocker issuer id as mentioned in the URI.'),
              v.metadata({ examples: ['in.gov.cbse'] }),
            ),
            mime: v.pipe(
              v.string(),
              v.description(
                'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
              ),
              v.metadata({ examples: ['application/pdf'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the certificate.'),
              v.metadata({ examples: ['Class XII Marksheet'] }),
            ),
            parent: v.pipe(
              v.string(),
              v.description('This will be blank.'),
              v.metadata({ examples: [' '] }),
            ),
            size: v.pipe(
              v.string(),
              v.description('This will be blank.'),
              v.metadata({ examples: [' '] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('String file.'),
              v.metadata({ examples: ['file'] }),
            ),
            uri: v.pipe(
              v.string(),
              v.description(
                'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
              ),
              v.metadata({ examples: ['in.gov.cbse-HSCER-201412345678'] }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          details: v.object({
            date: v.pipe(
              v.string(),
              v.description(
                'This contains the date of file upload in case of self uploaded documents',
              ),
              v.metadata({ examples: ['2015-05-12T15:50:38Z'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description(
                'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
              ),
              v.metadata({ examples: [''] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The id if this item is a folder.'),
              v.metadata({ examples: ['5678'] }),
            ),
            issuer: v.pipe(
              v.string(),
              v.description(
                'The name of the issuer. This is blank in case of uploaded documents and folders.',
              ),
              v.metadata({ examples: [''] }),
            ),
            mime: v.pipe(
              v.string(),
              v.description(
                'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
              ),
              v.metadata({ examples: [''] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the file or folder.'),
              v.metadata({ examples: ['My Documents'] }),
            ),
            parent: v.pipe(
              v.string(),
              v.description('The id of the parent folder.'),
              v.metadata({ examples: ['1234'] }),
            ),
            size: v.pipe(
              v.string(),
              v.description('Size of file or folder.'),
              v.metadata({ examples: ['366481'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('String dir for folder and string file for file.'),
              v.metadata({ examples: ['dir'] }),
            ),
            uri: v.pipe(
              v.string(),
              v.description(
                'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
              ),
              v.metadata({ examples: [''] }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullDoctype: t.procedure.output(DocTypeResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullIssuers: t.procedure.output(IssuerResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullParameters: t.procedure.output(SearchParametersResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullPulldocument: t.procedure
    .output(v.partial(v.object({ details: v.object({ uri: v.string() }) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Revoke: t.procedure
    .input(
      v.object({
        token: v.pipe(v.string(), v.description('The token that needs to be revoked.')),
        token_type_hint: v.optional(
          v.pipe(
            v.picklist(['refresh_token', 'access_token']),
            v.description(
              'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Token: t.procedure
    .input(
      v.partial(
        v.object({
          'Get access token using authorization code': AccessTokenSchema,
          'Get access token using device code and OTP': DeviceAccessTokenSchema,
          'Get access token using refresh token': RefreshTokenSchema,
        }),
      ),
    )
    .output(AccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21User: t.procedure
    .output(
      v.partial(
        v.object({
          details: v.pipe(
            v.looseObject({
              digilockerid: v.pipe(
                v.string(),
                v.description('A unique 36 character DigiLocker Id of the user account.'),
                v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
              ),
              dob: v.pipe(
                v.string(),
                v.description(
                  'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
                ),
                v.metadata({ examples: ['31121970'] }),
              ),
              eaadhar: v.optional(
                v.pipe(
                  v.picklist(['Y', 'N']),
                  v.description(
                    'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
                  ),
                ),
              ),
              gender: v.pipe(
                v.picklist(['M', 'F', 'T']),
                v.description(
                  'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the user as registered with DigiLocker.'),
                v.metadata({ examples: ['Sunil Kumar'] }),
              ),
            }),
            v.check((input) => ['eaadhaar'].every((key) => key in input)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21XmlUri: t.procedure.input(v.object({ uri: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth22FilesIssued: t.procedure
    .output(
      v.object({
        items: v.pipe(
          v.array(
            v.object({
              date: v.pipe(v.string(), v.minCodePoints(1)),
              description: v.pipe(v.string(), v.minCodePoints(1)),
              doctype: v.pipe(v.string(), v.minCodePoints(1)),
              issuer: v.pipe(v.string(), v.minCodePoints(1)),
              issuerid: v.pipe(v.string(), v.minCodePoints(1)),
              mime: v.optional(v.array(v.partial(v.object({})))),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              parent: v.string(),
              size: v.string(),
              type: v.pipe(v.string(), v.minCodePoints(1)),
              uri: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        resource: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth22XmlEaadhaar: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
