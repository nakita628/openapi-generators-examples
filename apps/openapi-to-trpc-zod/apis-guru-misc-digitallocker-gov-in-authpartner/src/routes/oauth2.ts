import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth21Authorize: t.procedure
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
        Verified_mobile: z.int().exactOptional(),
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
  getOauth21FileUri: t.procedure.input(z.object({ uri: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth21Files: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesIssued: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesId: t.procedure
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
            id: z
              .int()
              .meta({ description: 'The id if this item is a folder.', examples: ['5678'] }),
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
    .output(z.object({ details: z.object({ uri: z.string() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Revoke: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Token: t.procedure
    .input(
      z.object({
        'Get access token using authorization code': AccessTokenSchema.exactOptional(),
        'Get access token using device code and OTP': DeviceAccessTokenSchema.exactOptional(),
        'Get access token using refresh token': RefreshTokenSchema.exactOptional(),
      }),
    )
    .output(AccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21User: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21XmlUri: t.procedure.input(z.object({ uri: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth22FilesIssued: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth22XmlEaadhaar: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
