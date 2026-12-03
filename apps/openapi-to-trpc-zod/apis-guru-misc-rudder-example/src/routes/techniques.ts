import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesSchema,
  TechniquesVersionsSchema,
} from '../components'

const t = initTRPC.create()

export const techniquesRouter = t.router({
  getTechniques: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTechniques: t.procedure
    .input(TechniquesSchema)
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesCategories: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniqueCategories: CategoriesTreeSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesReload: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesVersions: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesVersionsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueId: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({
          techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdDirectives: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniquesDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({
          techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
        body: TechniquesSchema,
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            techniques: z
              .object({
                id: z.string().meta({ description: 'Deleted technique ID', examples: ['foo'] }),
                version: z
                  .string()
                  .meta({ description: 'Deleted technique version', examples: [1] }),
              })
              .exactOptional(),
          })
          .refine((val) => ['resources'].every((key) => key in val)),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionDirectives: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniqueDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionResources: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ resources: TechniquesResourcesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionRevisions: t.procedure
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesRevisionsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
