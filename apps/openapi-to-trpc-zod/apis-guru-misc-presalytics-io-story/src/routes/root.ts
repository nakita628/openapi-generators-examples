import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventSchema,
  MessageSchema,
  SessionSchema,
  StatusSchema,
  StoryCollaboratorSchema,
  StorySchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        include_relationships: z.boolean().exactOptional(),
        include_outline: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(StorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(
      z.object({
        include_outline: z.boolean().exactOptional(),
        outline: z.string().exactOptional(),
      }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include_relationships: z.boolean().exactOptional(),
        include_outline: z.boolean().exactOptional(),
        full: z.boolean().exactOptional(),
        refresh_cache: z.boolean().exactOptional(),
      }),
    )
    .output(StorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putId: t.procedure
    .input(
      z.object({ id: z.uuid(), include_outline: z.boolean().exactOptional(), body: StorySchema }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdAnalytics: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaborators: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(StoryCollaboratorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdCollaborators: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        collaborator_type: z.string().exactOptional(),
        user_email: z.string().exactOptional(),
        user_id: z.uuid().exactOptional(),
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype: t.procedure
    .input(
      z.object({ id: z.uuid(), story_collaborator_userid: z.uuid(), permissiontype: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdCollaboratorsInactive: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        action: z.string().exactOptional(),
        lead_id: z.int32().exactOptional(),
        user_id: z.uuid().exactOptional(),
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }))
    .output(StoryCollaboratorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        story_collaborator_userid: z.uuid(),
        body: StoryCollaboratorSchema,
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdEvents: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdEvents: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        action: z.enum(['create', 'fire', 'change', 'delete']).exactOptional(),
        action_params: z.any().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdFile: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        replace_existing: z.boolean().exactOptional(),
        obsolete_id: z.uuid().exactOptional(),
        include_outline: z.boolean().exactOptional(),
      }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdFileOoxmlAutomationId: t.procedure
    .input(z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdFileOoxmlAutomationId: t.procedure
    .input(z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdMessages: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdMessages: t.procedure.input(z.object({ id: z.uuid(), body: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdOutline: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdOutline: t.procedure.input(z.object({ id: z.uuid(), body: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdPublic: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdReveal: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdSessions: t.procedure
    .input(z.object({ id: z.uuid(), include_relationships: z.boolean().exactOptional() }))
    .output(z.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdSessions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        collaboratorUserId: z.uuid().exactOptional(),
        host: z.string().exactOptional(),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdStatus: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(StatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
