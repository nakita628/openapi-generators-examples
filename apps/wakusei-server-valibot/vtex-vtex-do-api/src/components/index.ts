import * as v from 'valibot'

export const AddCommentRequestSchema = v.pipe(
  v.object({ text: v.string() }),
  v.metadata({ examples: [{ text: 'escreva seu comentário' }] }),
)

export type AddCommentRequestSchema = v.InferOutput<typeof AddCommentRequestSchema>

export const AssigneeSchema = v.pipe(
  v.object({ email: v.string(), id: v.nullable(v.string()), name: v.nullable(v.string()) }),
  v.metadata({ examples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }] }),
)

export type AssigneeSchema = v.InferOutput<typeof AssigneeSchema>

export const EditTaskRequestSchema = v.pipe(
  v.object({ status: v.string() }),
  v.metadata({ examples: [{ status: 'InProgress' }] }),
)

export type EditTaskRequestSchema = v.InferOutput<typeof EditTaskRequestSchema>

export const FollowerSchema = v.pipe(
  v.object({ email: v.string(), id: v.nullable(v.string()), name: v.nullable(v.string()) }),
  v.metadata({ examples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] }),
)

export type FollowerSchema = v.InferOutput<typeof FollowerSchema>

export const NewNoteRequestSchema = v.object({
  description: v.string(),
  domain: v.string(),
  target: v.pipe(
    v.partial(v.object({ id: v.string(), type: v.string(), url: v.string() })),
    v.description('Target.'),
  ),
})

export type NewNoteRequestSchema = v.InferOutput<typeof NewNoteRequestSchema>

export const TargetSchema = v.pipe(
  v.object({ id: v.string(), type: v.string(), url: v.string() }),
  v.metadata({
    examples: [
      {
        id: 'v964735bdev-01',
        type: 'order',
        url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
      },
    ],
  }),
)

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const NewTaskRequestSchema = v.pipe(
  v.object({
    assignee: AssigneeSchema,
    context: v.string(),
    description: v.string(),
    domain: v.string(),
    dueDate: v.string(),
    followers: v.pipe(v.array(FollowerSchema), v.description('')),
    name: v.string(),
    parentTaskId: v.nullable(v.string()),
    priority: v.string(),
    surrogateKey: v.string(),
    target: v.pipe(v.array(TargetSchema), v.description('')),
  }),
  v.metadata({
    examples: [
      {
        assignee: { email: 'frederico.santos@vtex.com.br', id: null, name: null },
        context: 'Marketplace',
        description: 'Ajudar na doc API para lancar no postman',
        domain: 'oms',
        dueDate: '2016-03-01',
        followers: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }],
        name: 'pricing',
        parentTaskId: null,
        priority: 'Critical',
        surrogateKey: '505224-0',
        target: [
          {
            id: '633730670642-01',
            type: 'order',
            url: 'https://recorrenciaqa.vtexcommercebeta.com.br/admin/checkout/orders/633730670642-01',
          },
        ],
      },
    ],
  }),
)

export type NewTaskRequestSchema = v.InferOutput<typeof NewTaskRequestSchema>
