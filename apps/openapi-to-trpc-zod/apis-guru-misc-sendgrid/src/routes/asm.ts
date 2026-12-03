import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const asmRouter = t.router({
  getAsmGroups: t.procedure
    .input(z.object({ id: z.int().exactOptional() }))
    .output(z.array(SuppressionGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroups: t.procedure
    .input(SuppressionGroupRequestBaseSchema)
    .output(
      z.object({
        description: z
          .string()
          .meta({ description: 'A brief description of the suppression group.' }),
        id: z.int().meta({ description: 'The ID of the suppression group.' }),
        is_default: z
          .boolean()
          .meta({ description: 'Indicates if this is the default suppression group.' }),
        name: z.string().meta({ description: 'The name of the suppression group.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.string() }))
    .output(
      z.intersection(
        SuppressionGroupRequestBaseSchema,
        z.object({
          id: z.int().meta({ description: 'The ID of the suppression group.' }),
          last_email_sent_at: z.string().nullable().exactOptional(),
          unsubscribes: z
            .int()
            .meta({ description: 'The number of unsubscribes, or suppressions, in this group.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAsmGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        body: SuppressionGroupRequestBaseSchema.meta({
          examples: [
            {
              description: 'Suggestions for items our users might like.',
              id: 103,
              name: 'Item Suggestions',
            },
          ],
        }),
      }),
    )
    .output(SuppressionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupIdSuppressions: t.procedure
    .input(z.object({ group_id: z.string() }))
    .output(
      z
        .array(z.email())
        .meta({
          description: 'The list of email addresses belonging to the given suppression group.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressions: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The array of email addresses to add or find.' }),
      }),
    )
    .output(
      z.object({
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The email addresses you added to the unsubscribe group' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressionsSearch: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The array of email addresses to add or find.' }),
      }),
    )
    .output(
      z
        .array(z.email())
        .meta({
          description: 'The email address from your search that do exist in the suppression group.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupIdSuppressionsEmail: t.procedure
    .input(z.object({ group_id: z.string(), email: z.string() }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressions: t.procedure
    .output(
      z.array(
        z.object({
          created_at: z
            .int()
            .meta({ description: 'A UNIX timestamp indicating when the suppression was created.' }),
          email: z.string().meta({ description: 'The email address that was suppressed.' }),
          group_id: z
            .int()
            .meta({
              description: 'The id of the suppression group that this email address belongs to.',
            }),
          group_name: z
            .string()
            .meta({
              description: 'The name of the suppression group that this email address belongs to.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmSuppressionsGlobal: t.procedure
    .input(SuppressionsRequestSchema)
    .output(
      z.object({
        recipient_emails: z
          .array(z.email())
          .meta({ description: 'The email addresses that are globally suppressed' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsGlobalEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        recipient_email: z
          .email()
          .meta({
            description:
              'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmSuppressionsGlobalEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        suppressions: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'The description of the suppression group.' }),
              id: z.int().meta({ description: 'The id of the suppression group.' }),
              is_default: z
                .boolean()
                .meta({
                  description: 'Indicates if the suppression group  is set as the default.',
                }),
              name: z.string().meta({ description: 'The name of the suppression group.' }),
              suppressed: z
                .boolean()
                .meta({
                  description: 'Indicates if the given email address is suppressed for this group.',
                }),
            }),
          )
          .meta({ description: 'The array of suppression groups.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
