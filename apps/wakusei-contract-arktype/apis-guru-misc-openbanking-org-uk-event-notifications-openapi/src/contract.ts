import { oc } from '@orpc/contract'

export const contract = {
  postEventNotifications: oc.route({
    method: 'POST',
    path: '/event-notifications',
    tags: ['Event Notification'],
    summary: 'Send an event notification',
    successStatus: 202,
    successDescription: 'Accepted',
  }),
}
