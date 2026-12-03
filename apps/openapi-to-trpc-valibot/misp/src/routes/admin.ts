import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  ExtendedUserSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
  UserListSchema,
  UserNoIdSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminUsersAdd: t.procedure
    .input(UserNoIdSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersEditUserId: t.procedure
    .input(v.object({ userId: UserIdSchema, body: UserSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersDeleteUserId: t.procedure
    .input(v.object({ userId: UserIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/users/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.output(UserListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminUsersViewUserId: t.procedure
    .input(v.object({ userId: UserIdSchema }))
    .output(ExtendedUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganisationsAdd: t.procedure
    .input(OrganisationNoIdSchema)
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOrganisationsEditOrganisationId: t.procedure
    .input(
      v.object({
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
        name: v.optional(OrganisationNameSchema),
        type: v.optional(OrganisationTypeSchema),
        nationality: v.optional(v.nullable(v.string())),
        sector: v.optional(v.nullable(v.string())),
        contacts: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        local: v.optional(v.nullable(v.boolean())),
        uuid: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        restricted_to_domain: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
        ),
      }),
    )
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganisationsDeleteOrganisationId: t.procedure
    .input(v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Organisation deleted'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/admin/organisations/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminLogs: t.procedure
    .input(
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: LogIdSchema,
          title: LogTitleSchema,
          created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          model: ModelNameSchema,
          model_id: ModelIdSchema,
          action: LogActionTypeSchema,
          user_id: UserIdSchema,
          change: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
          ),
          email: v.pipe(v.string(), v.email()),
          org: v.pipe(
            v.string(),
            v.description('Text search for log organisation name property'),
            v.metadata({ examples: ['ORG_%'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%updated by User%'] }),
          ),
          ip: v.pipe(v.string(), v.description('Text search for log ip property')),
        }),
      ),
    )
    .output(v.array(v.partial(v.object({ Log: LogSchema }))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
