import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ userId: UserIdSchema, body: UserSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersDeleteUserId: t.procedure
    .input(z.object({ userId: UserIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/users/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.output(UserListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminUsersViewUserId: t.procedure
    .input(z.object({ userId: UserIdSchema }))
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
      z.object({
        organisationId: z.xor([OrganisationIdSchema, UUIDSchema]),
        name: OrganisationNameSchema.exactOptional(),
        type: OrganisationTypeSchema.exactOptional(),
        nationality: z.string().nullable().exactOptional(),
        sector: z.string().nullable().exactOptional(),
        contacts: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        local: z.boolean().nullable().exactOptional(),
        uuid: z.uuid().nullable().exactOptional(),
        restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
      }),
    )
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganisationsDeleteOrganisationId: t.procedure
    .input(z.object({ organisationId: z.xor([OrganisationIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Organisation deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/admin/organisations/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminLogs: t.procedure
    .input(
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: LogIdSchema.exactOptional(),
        title: LogTitleSchema.exactOptional(),
        created: z
          .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
          .exactOptional(),
        model: ModelNameSchema.exactOptional(),
        model_id: ModelIdSchema.exactOptional(),
        action: LogActionTypeSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          })
          .exactOptional(),
        ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
      }),
    )
    .output(z.array(z.object({ Log: LogSchema.exactOptional() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
