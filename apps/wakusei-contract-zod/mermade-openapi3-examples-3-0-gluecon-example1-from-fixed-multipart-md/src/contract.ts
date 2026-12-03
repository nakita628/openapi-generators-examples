import { oc } from '@orpc/contract'

export const contract = {
  postSubmit: oc.route({ method: 'POST', path: '/submit', successDescription: 'Great Success!' }),
}
