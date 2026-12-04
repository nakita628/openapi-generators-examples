import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  DirEntrySchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  ShareSchema,
  ShareScopeSchema,
  TOTPConfigSchema,
  TokenSchema,
  UserProfileSchema,
  UserTOTPConfigSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserToken: t.procedure.output(TokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserLogout: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserChangepwd: t.procedure
    .input(PwdChangeSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure.output(UserProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserProfile: t.procedure
    .input(UserProfileSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser2faRecoverycodes: t.procedure.output(v.array(RecoveryCodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUser2faRecoverycodes: t.procedure.output(v.array(v.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserTotpConfigs: t.procedure.output(v.array(TOTPConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTotpGenerate: t.procedure
    .input(
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to generate the secret'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          config_name: v.string(),
          issuer: v.string(),
          secret: v.string(),
          qr_code: v.pipe(v.string(), v.description('QR code png encoded as BASE64')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTotpValidate: t.procedure
    .input(
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to validate the passcode'),
          ),
          passcode: v.pipe(v.string(), v.description('passcode to validate')),
          secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
        }),
      ),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTotpSave: t.procedure
    .input(UserTOTPConfigSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserShares: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(ShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserShares: t.procedure
    .input(ShareSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserSharesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.pipe(v.string(), v.description('optional description'))),
        scope: v.optional(ShareScopeSchema),
        paths: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
            ),
            v.metadata({ examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']] }),
          ),
        ),
        username: v.optional(v.string()),
        created_at: v.optional(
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
            v.description('creation time as unix timestamp in milliseconds'),
          ),
        ),
        updated_at: v.optional(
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
            v.description('last update time as unix timestamp in milliseconds'),
          ),
        ),
        last_use_at: v.optional(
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
            v.description('last use time as unix timestamp in milliseconds'),
          ),
        ),
        expires_at: v.optional(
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
              'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
            ),
          ),
        ),
        max_tokens: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('maximum allowed access tokens. 0 means no limit'),
          ),
        ),
        used_tokens: v.optional(v.pipe(v.number(), v.integer())),
        allow_from: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
            ),
            v.metadata({ examples: [['192.0.2.0/24', '2001:db8::/32']] }),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFileActionsCopy: t.procedure
    .input(v.object({ path: v.string(), target: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFileActionsMove: t.procedure
    .input(v.object({ path: v.string(), target: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserDirs: t.procedure
    .input(v.partial(v.object({ path: v.string() })))
    .output(v.array(DirEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserDirs: t.procedure
    .input(v.object({ path: v.string(), mkdir_parents: v.optional(v.boolean()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserDirs: t.procedure
    .input(v.object({ path: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserDirs: t.procedure
    .input(v.object({ path: v.string(), target: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFiles: t.procedure.input(v.object({ path: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserFiles: t.procedure
    .input(v.partial(v.object({ path: v.string(), mkdir_parents: v.boolean() })))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFiles: t.procedure
    .input(v.object({ path: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserFiles: t.procedure
    .input(v.object({ path: v.string(), target: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFilesUpload: t.procedure
    .input(v.object({ path: v.string(), mkdir_parents: v.optional(v.boolean()) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserFilesMetadata: t.procedure
    .input(
      v.object({
        path: v.string(),
        modification_time: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('File modification time as unix timestamp in milliseconds'),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserStreamzip: t.procedure
    .input(v.array(v.pipe(v.string(), v.description('Absolute file or folder path'))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
