import { type } from 'arktype'

export const AddCommentRequestSchema = type({ text: 'string' })

export type AddCommentRequestSchema = typeof AddCommentRequestSchema.infer

export const AssigneeSchema = type({ email: 'string', id: 'string | null', name: 'string | null' })

export type AssigneeSchema = typeof AssigneeSchema.infer

export const EditTaskRequestSchema = type({ status: 'string' })

export type EditTaskRequestSchema = typeof EditTaskRequestSchema.infer

export const FollowerSchema = type({ email: 'string', id: 'string | null', name: 'string | null' })

export type FollowerSchema = typeof FollowerSchema.infer

export const NewNoteRequestSchema = type({
  description: 'string',
  domain: 'string',
  target: type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }).describe('Target.'),
})

export type NewNoteRequestSchema = typeof NewNoteRequestSchema.infer

export const TargetSchema = type({ id: 'string', type: 'string', url: 'string' })

export type TargetSchema = typeof TargetSchema.infer

export const NewTaskRequestSchema = type({
  assignee: AssigneeSchema,
  context: 'string',
  description: 'string',
  domain: 'string',
  dueDate: 'string',
  followers: type(FollowerSchema).array().describe(''),
  name: 'string',
  parentTaskId: 'string | null',
  priority: 'string',
  surrogateKey: 'string',
  target: type(TargetSchema).array().describe(''),
})

export type NewTaskRequestSchema = typeof NewTaskRequestSchema.infer
