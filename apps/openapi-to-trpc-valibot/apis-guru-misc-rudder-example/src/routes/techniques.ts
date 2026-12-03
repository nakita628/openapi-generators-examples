import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTechniques: t.procedure
    .input(TechniquesSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesCategories: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniqueCategories: CategoriesTreeSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesReload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesVersions: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesVersionsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueId: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({
          techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdDirectives: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('listTechniquesDirectives'),
          v.description('The id of the action'),
        ),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({
          techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
        body: TechniquesSchema,
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.pipe(
          v.looseObject({
            techniques: v.optional(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Deleted technique ID'),
                  v.metadata({ examples: ['foo'] }),
                ),
                version: v.pipe(
                  v.string(),
                  v.description('Deleted technique version'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
          }),
          v.check((input) => ['resources'].every((key) => key in input)),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionDirectives: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniqueDirectives'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionResources: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ resources: TechniquesResourcesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionRevisions: t.procedure
    .input(
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesRevisionsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
