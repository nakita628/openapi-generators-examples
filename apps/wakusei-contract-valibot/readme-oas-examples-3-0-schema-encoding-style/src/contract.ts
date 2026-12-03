import { oc } from '@orpc/contract'

export const contract = {
  putFormPrimitive: oc.route({
    method: 'PUT',
    path: '/form/primitive',
    summary: 'Form style serialization',
    description: 'Form style serialization',
  }),
}
