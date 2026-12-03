import { oc } from '@orpc/contract'

export const contract = {
  postAnythingAnd: oc.route({
    method: 'POST',
    path: '/anything/and',
    summary: 'Multiple forms of auth are required (&&)',
    successStatus: 201,
  }),
  postAnythingOr: oc.route({
    method: 'POST',
    path: '/anything/or',
    summary: 'Two forms of auth can be used, only one is required (||)',
    successStatus: 201,
  }),
  postAnythingAndOr: oc.route({
    method: 'POST',
    path: '/anything/and-or',
    summary:
      'Two security flows are present, one of which has multiple forms of required auth (&& ||)',
    successStatus: 201,
  }),
  postAnythingManyAndOr: oc.route({
    method: 'POST',
    path: '/anything/many-and-or',
    summary: 'Many security flows are present, each with multiple forms of required auth (&& ||)',
    successStatus: 201,
  }),
}
