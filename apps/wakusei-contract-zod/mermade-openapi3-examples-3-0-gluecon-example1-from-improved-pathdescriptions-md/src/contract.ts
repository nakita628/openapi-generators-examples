import { oc } from '@orpc/contract'

export const contract = {
  getSpeakers: oc.route({
    method: 'GET',
    path: '/speakers',
    successDescription: 'List of speakers',
  }),
  postSpeakers: oc.route({
    method: 'POST',
    path: '/speakers',
    description: 'Use a `application/x-www-urlencoded-form` to send speaker related information',
    successStatus: 201,
    successDescription: 'Acknowledge creation of a new speaker resource',
  }),
  deleteSpeakers: oc.route({
    method: 'DELETE',
    path: '/speakers',
    successStatus: 204,
    successDescription: 'Acknowledge successful deleted',
  }),
}
