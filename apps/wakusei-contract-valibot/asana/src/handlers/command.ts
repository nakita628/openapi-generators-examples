import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCommandCodingAgentSessions = os.postCommandCodingAgentSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommandCodingAgentSessionsSessionGid =
  os.getCommandCodingAgentSessionsSessionGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandCodingAgents = os.getCommandCodingAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandLabels = os.postCommandLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommandLabelsLabelGid = os.deleteCommandLabelsLabelGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommandReleases = os.getCommandReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandReleases = os.postCommandReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandReleasesReleaseGid = os.getCommandReleasesReleaseGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCommandReleasesReleaseGid = os.putCommandReleasesReleaseGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCommandReleasesReleaseGid = os.deleteCommandReleasesReleaseGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommandReleasesReleaseGidTickets = os.getCommandReleasesReleaseGidTickets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCommandReleasesReleaseGidTicketsAdd =
  os.postCommandReleasesReleaseGidTicketsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandReleasesReleaseGidTicketsRemove =
  os.postCommandReleasesReleaseGidTicketsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandReleasesReleaseGidTeamspacesAdd =
  os.postCommandReleasesReleaseGidTeamspacesAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandReleasesReleaseGidTeamspacesRemove =
  os.postCommandReleasesReleaseGidTeamspacesRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandTeamspaces = os.getCommandTeamspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandTeamspaces = os.postCommandTeamspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandTeamspacesTeamspaceGid = os.getCommandTeamspacesTeamspaceGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCommandTeamspacesTeamspaceGid = os.putCommandTeamspacesTeamspaceGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCommandTeamspacesTeamspaceGid = os.deleteCommandTeamspacesTeamspaceGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommandTeamspacesTeamspaceGidTickets =
  os.getCommandTeamspacesTeamspaceGidTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommandTickets = os.postCommandTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandTicketsTicketGid = os.getCommandTicketsTicketGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCommandTicketsTicketGid = os.putCommandTicketsTicketGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCommandTicketsTicketGid = os.deleteCommandTicketsTicketGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCommandTicketsTicketGidLabelsAdd = os.postCommandTicketsTicketGidLabelsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCommandTicketsTicketGidLabelsRemove =
  os.postCommandTicketsTicketGidLabelsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommandTodosTodoGid = os.getCommandTodosTodoGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCommandTodosTodoGid = os.putCommandTodosTodoGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommandTodosTodoGid = os.deleteCommandTodosTodoGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCommandTicketsTicketGidTodos = os.postCommandTicketsTicketGidTodos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
