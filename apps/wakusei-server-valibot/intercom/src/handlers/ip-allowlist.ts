import { os } from '@orpc/server'
import { IpAllowlistSchema } from '../components'

export const getIpAllowlist = os
  .route({
    method: 'GET',
    path: '/ip_allowlist',
    tags: ['IP Allowlist'],
    summary: 'Get IP allowlist settings',
    description:
      'Retrieve the current IP allowlist configuration for the workspace.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .output(IpAllowlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpAllowlist = os
  .route({
    method: 'PUT',
    path: '/ip_allowlist',
    tags: ['IP Allowlist'],
    summary: 'Update IP allowlist settings',
    description:
      'Update the IP allowlist configuration for the workspace.\n\nBoth `enabled` and `ip_allowlist` are optional. A field you omit is left unchanged, and a request with neither returns the current settings without changing anything. Sending `null` for a field is the same as omitting it.\n\nEvery non-blank `ip_allowlist` entry must be an IPv4 address or an IPv4 range in CIDR notation. Blank entries are ignored and surrounding whitespace is trimmed. Any other entry, including an IPv6 address, returns a 422 `parameter_invalid` error.\n\nWhen the update leaves the allowlist enabled with at least one entry, the request must come from an IPv4 address that is on the list. A request from an IPv6 address can never match an IPv4 allowlist, so it returns the lockout 422 below.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n\n{% admonition type="warning" name="Lockout Protection" %}\n  The API will reject updates that would lock out the caller\'s IP address. Ensure your current IP is included in the allowlist when enabling the feature.\n{% /admonition %}\n',
    successDescription: 'Successful response',
  })
  .input(IpAllowlistSchema)
  .output(IpAllowlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
