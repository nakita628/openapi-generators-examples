import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          response_type: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          Code_challenge: Schema.optionalKey(
            Schema.Struct({
              parameter: Schema.optionalKey(Schema.Literals(['Base64URL', 'SHA256'])),
            }).annotate({
              jsonSchemaExamples: ['base64_url_encode_without_padding(sha256(code_verifier))'],
            }),
          ),
          Code_challenge_method: Schema.optionalKey(
            Schema.Struct({ parameter: Schema.optionalKey(Schema.Literal('S256')) }),
          ),
          dl_flow: Schema.optionalKey(Schema.String),
          Verified_mobile: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.Struct({
              access_token: Schema.String,
              expires_in: Schema.Number.check(Schema.isInt()),
              scope: Schema.String,
              token_type: Schema.String,
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Code: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema))
    .output(Schema.toStandardSchemaV1(DeviceAuthorizationCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21FileUpload: t.procedure
    .output(Schema.toStandardSchemaV1(FileUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FileUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21Files: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directory: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              date: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              description: Schema.String,
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [189079894] }),
              issuer: Schema.String,
              mime: Schema.String,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              parent: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              size: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              uri: Schema.String,
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesIssued: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.Struct({
              date: Schema.String.annotate({
                description:
                  'This contains the date on which the certificate was last modified in DigiLocker.',
                jsonSchemaExamples: ['2015-05-12T15:50:38Z'],
              }),
              description: Schema.String.annotate({
                description:
                  'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
                jsonSchemaExamples: ['Class XII Marksheet'],
              }),
              doctype: Schema.String.annotate({
                description: 'A 5 character unique document type provided by DigiLocker.',
                jsonSchemaExamples: ['HSCER'],
              }),
              issuer: Schema.String.annotate({
                description: 'The name of the issuer.',
                jsonSchemaExamples: ['CBSE'],
              }),
              issuerid: Schema.String.annotate({
                description: 'Unique DigiLocker issuer id as mentioned in the URI.',
                jsonSchemaExamples: ['in.gov.cbse'],
              }),
              mime: Schema.String.annotate({
                description:
                  'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
                jsonSchemaExamples: ['application/pdf'],
              }),
              name: Schema.String.annotate({
                description: 'The name of the certificate.',
                jsonSchemaExamples: ['Class XII Marksheet'],
              }),
              parent: Schema.String.annotate({
                description: 'This will be blank.',
                jsonSchemaExamples: [' '],
              }),
              size: Schema.String.annotate({
                description: 'This will be blank.',
                jsonSchemaExamples: [' '],
              }),
              type: Schema.String.annotate({
                description: 'String file.',
                jsonSchemaExamples: ['file'],
              }),
              uri: Schema.String.annotate({
                description:
                  'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
                jsonSchemaExamples: ['in.gov.cbse-HSCER-201412345678'],
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.Struct({
              date: Schema.String.annotate({
                description:
                  'This contains the date of file upload in case of self uploaded documents',
                jsonSchemaExamples: ['2015-05-12T15:50:38Z'],
              }),
              description: Schema.String.annotate({
                description:
                  'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
                jsonSchemaExamples: [''],
              }),
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The id if this item is a folder.',
                jsonSchemaExamples: ['5678'],
              }),
              issuer: Schema.String.annotate({
                description:
                  'The name of the issuer. This is blank in case of uploaded documents and folders.',
                jsonSchemaExamples: [''],
              }),
              mime: Schema.String.annotate({
                description:
                  'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
                jsonSchemaExamples: [''],
              }),
              name: Schema.String.annotate({
                description: 'The name of the file or folder.',
                jsonSchemaExamples: ['My Documents'],
              }),
              parent: Schema.String.annotate({
                description: 'The id of the parent folder.',
                jsonSchemaExamples: ['1234'],
              }),
              size: Schema.String.annotate({
                description: 'Size of file or folder.',
                jsonSchemaExamples: ['366481'],
              }),
              type: Schema.String.annotate({
                description: 'String dir for folder and string file for file.',
                jsonSchemaExamples: ['dir'],
              }),
              uri: Schema.String.annotate({
                description:
                  'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
                jsonSchemaExamples: [''],
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullDoctype: t.procedure
    .output(Schema.toStandardSchemaV1(DocTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullIssuers: t.procedure
    .output(Schema.toStandardSchemaV1(IssuerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullParameters: t.procedure
    .output(Schema.toStandardSchemaV1(SearchParametersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullPulldocument: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ details: Schema.optionalKey(Schema.Struct({ uri: Schema.String })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Revoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The token that needs to be revoked.' }),
          token_type_hint: Schema.optionalKey(
            Schema.Literals(['refresh_token', 'access_token']).annotate({
              description:
                'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Token: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Get access token using authorization code': Schema.optionalKey(AccessTokenSchema),
          'Get access token using device code and OTP': Schema.optionalKey(DeviceAccessTokenSchema),
          'Get access token using refresh token': Schema.optionalKey(RefreshTokenSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21User: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                digilockerid: Schema.String.annotate({
                  description: 'A unique 36 character DigiLocker Id of the user account.',
                  jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
                }),
                dob: Schema.String.annotate({
                  description:
                    'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
                  jsonSchemaExamples: ['31121970'],
                }),
                eaadhar: Schema.optionalKey(
                  Schema.Literals(['Y', 'N']).annotate({
                    description:
                      'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
                  }),
                ),
                gender: Schema.Literals(['M', 'F', 'T']).annotate({
                  description:
                    'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
                }),
                name: Schema.String.annotate({
                  description: 'The name of the user as registered with DigiLocker.',
                  jsonSchemaExamples: ['Sunil Kumar'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(Schema.makeFilter((input) => ['eaadhaar'].every((key) => key in input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21XmlUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth22FilesIssued: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              date: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              doctype: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              issuer: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              issuerid: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              mime: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              parent: Schema.String,
              size: Schema.String,
              type: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              uri: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth22XmlEaadhaar: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
