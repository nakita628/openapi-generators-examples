import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: TechniquesSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTechniques: t.procedure
    .input(Schema.toStandardSchemaV1(TechniquesSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: Schema.Struct({ technique: EditorTechniqueSchema }) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesCategories: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniqueCategories: CategoriesTreeSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: TechniquesSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesVersions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: TechniquesVersionsSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            techniques: Schema.Array(Schema.Struct({ JREditorTechnique: EditorTechniqueSchema })),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdDirectives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniquesDirectives').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            techniques: Schema.Array(Schema.Struct({ JREditorTechnique: EditorTechniqueSchema })),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
          body: TechniquesSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: Schema.Struct({ technique: EditorTechniqueSchema }) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.StructWithRest(
            Schema.Struct({
              techniques: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Deleted technique ID',
                    jsonSchemaExamples: ['foo'],
                  }),
                  version: Schema.String.annotate({
                    description: 'Deleted technique version',
                    jsonSchemaExamples: [1],
                  }),
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['resources'].every((key) => key in input))),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionDirectives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniqueDirectives').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ resources: TechniquesResourcesSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: TechniquesRevisionsSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
