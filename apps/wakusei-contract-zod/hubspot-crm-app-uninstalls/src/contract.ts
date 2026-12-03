import { oc } from '@orpc/contract'

export const contract = {
  deleteAppinstalls202609ExternalInstall: oc.route({
    method: 'DELETE',
    path: '/appinstalls/2026-09/external-install',
    tags: ['Basic'],
    summary: 'Uninstall app',
    description:
      "Use this endpoint to uninstall your app from a customer's HubSpot account. If successful, this endpoint will return a 204 and the customer will receive an email notification that the developer has uninstall the app from their account.",
    successStatus: 204,
    successDescription: 'No content',
  }),
}
