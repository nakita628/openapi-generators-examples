import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesSerial: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the device' })),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude of the device' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude of the device' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Physical address of the device' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes for the device, limited to 255 characters',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of tags assigned to the device',
            }),
          ),
          networkId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the network the device belongs to' }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the device' }),
          ),
          model: Schema.optionalKey(Schema.String.annotate({ description: 'Model of the device' })),
          mac: Schema.optionalKey(
            Schema.String.annotate({ description: 'MAC address of the device' }),
          ),
          lanIp: Schema.optionalKey(
            Schema.String.annotate({ description: 'LAN IP address of the device' }),
          ),
          firmware: Schema.optionalKey(
            Schema.String.annotate({ description: 'Firmware version of the device' }),
          ),
          floorPlanId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL link to the device in the Meraki Dashboard',
            }),
          ),
          details: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Additional property name' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Additional property value' }),
                ),
              }),
            ).annotate({ description: 'Additional device information' }),
          ),
          beaconIdParams: Schema.optionalKey(
            Schema.Struct({
              uuid: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The UUID to be used in the beacon identifier',
                }),
              ),
              major: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The major number to be used in the beacon identifier',
                }),
              ),
              minor: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The minor number to be used in the beacon identifier',
                }),
              ),
            }).annotate({
              description: 'Beacon Id parameters with an identifier and major and minor versions',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of a device' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of tags of a device' }),
          ),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The latitude of a device' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The longitude of a device' }),
          ),
          address: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The address of a device' }),
          ),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The notes for the device. String. Limited to 255 characters.',
            }),
          ),
          moveMapMarker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            }),
          ),
          switchProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
            }),
          ),
          floorPlanId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the device' })),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Latitude of the device' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Longitude of the device' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Physical address of the device' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes for the device, limited to 255 characters',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of tags assigned to the device',
            }),
          ),
          networkId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the network the device belongs to' }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the device' }),
          ),
          model: Schema.optionalKey(Schema.String.annotate({ description: 'Model of the device' })),
          mac: Schema.optionalKey(
            Schema.String.annotate({ description: 'MAC address of the device' }),
          ),
          lanIp: Schema.optionalKey(
            Schema.String.annotate({ description: 'LAN IP address of the device' }),
          ),
          firmware: Schema.optionalKey(
            Schema.String.annotate({ description: 'Firmware version of the device' }),
          ),
          floorPlanId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL link to the device in the Meraki Dashboard',
            }),
          ),
          details: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Additional property name' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Additional property value' }),
                ),
              }),
            ).annotate({ description: 'Additional device information' }),
          ),
          beaconIdParams: Schema.optionalKey(
            Schema.Struct({
              uuid: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The UUID to be used in the beacon identifier',
                }),
              ),
              major: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The major number to be used in the beacon identifier',
                }),
              ),
              minor: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The minor number to be used in the beacon identifier',
                }),
              ),
            }).annotate({
              description: 'Beacon Id parameters with an identifier and major and minor versions',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceDhcpSubnets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            subnet: Schema.optionalKey(Schema.String.annotate({ description: 'Subnet' })),
            vlanId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN ID' }),
            ),
            usedCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Count of used IP addresses in subnet',
              }),
            ),
            freeCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Count of free IP addresses in subnet',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialApplianceInterfacesPortsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          interface: Schema.optionalKey(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The slot number for the port',
                }),
              ),
              subslot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The subslot number for the port',
                }),
              ),
              number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The leaf port number',
                }),
              ),
            }).annotate({ description: 'The interface tuple used to identify the port' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.Literals(['lan', 'wan']).annotate({
                description: "The type of interface, 'wan' or 'lan', the port is configured as",
              }),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['cellular', 'ethernet'])).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['access', 'trunk']).annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.optionalKey(
            Schema.String.annotate({ description: "A port's identifier as labeled on the device" }),
          ),
          interface: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The full interface identifier for this port',
                }),
              ),
              slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The slot for this port',
                }),
              ),
              subslot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The subslot for this port',
                }),
              ),
              number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The leaf interface number for this port',
                }),
              ),
            }).annotate({ description: 'The structured interface identifier for this port' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the interface the port is mapped to',
            }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['lan', 'wan']).annotate({
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
              ),
              isFlexible: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the port interface type can convert between WAN and LAN',
                }),
              ),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                  isFlexible: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Whether the layer mode is mutable' }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literals(['cellular', 'ethernet']).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
              primary: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Indicates whether the uplink has the highest priority among the device's WAN ports",
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceInterfacesPortsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          number: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.Literals(['lan', 'wan']).annotate({
                description: "The type of interface, 'wan' or 'lan', the port is configured as",
              }),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['cellular', 'ethernet'])).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['access', 'trunk']).annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.optionalKey(
            Schema.String.annotate({ description: "A port's identifier as labeled on the device" }),
          ),
          interface: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The full interface identifier for this port',
                }),
              ),
              slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The slot for this port',
                }),
              ),
              subslot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The subslot for this port',
                }),
              ),
              number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The leaf interface number for this port',
                }),
              ),
            }).annotate({ description: 'The structured interface identifier for this port' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the interface the port is mapped to',
            }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['lan', 'wan']).annotate({
                  description: "The type of interface, 'wan' or 'lan', the port is configured as",
                }),
              ),
              isFlexible: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the port interface type can convert between WAN and LAN',
                }),
              ),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                  isFlexible: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Whether the layer mode is mutable' }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literals(['cellular', 'ethernet']).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
              primary: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Indicates whether the uplink has the highest priority among the device's WAN ports",
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(1800),
              Schema.isLessThanOrEqualTo(1209600),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perfScore: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Utilization for the device' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePrefixesDelegated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            origin: Schema.optionalKey(
              Schema.Struct({
                interface: Schema.String.annotate({
                  description: 'Uplink interface for this delegated prefix.',
                }),
              }).annotate({ description: 'Origin details for the delegated prefix.' }),
            ),
            prefix: Schema.String.annotate({
              description: 'Delegated IPv6 prefix in CIDR notation.',
            }),
            counts: Schema.optionalKey(
              Schema.Struct({
                assigned: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of assigned VLAN prefixes.',
                }),
                available: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of available VLAN prefixes.',
                }),
              }).annotate({ description: 'Usage counters for the delegated prefix.' }),
            ),
            method: Schema.Literals(['auto', 'manual']).annotate({
              description: 'Delegation method.',
            }),
            staticDelegatedPrefixId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Static delegated prefix id. Present when method is manual.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description for a manual delegated prefix.' }),
            ),
            isPreferred: Schema.Boolean.annotate({
              description: 'Whether this delegated prefix is preferred.',
            }),
            expiresAt: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Expiration time of the delegated prefix.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialAppliancePrefixesDelegatedVlanAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            vlan: Schema.optionalKey(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN id.' }),
                name: Schema.String.annotate({ description: 'VLAN name.' }),
              }).annotate({ description: 'VLAN details for the prefix assignment.' }),
            ),
            origin: Schema.optionalKey(
              Schema.Struct({
                interface: Schema.String.annotate({ description: 'Uplink interface origin.' }),
                prefix: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Delegated origin prefix.',
                  }),
                ),
              }).annotate({ description: 'Delegated prefix origin for this VLAN assignment.' }),
            ),
            status: Schema.Literals(['Active', 'Expiring soon', 'Not assigned']).annotate({
              description: 'Current assignment status.',
            }),
            ipv6: Schema.optionalKey(
              Schema.Struct({
                prefix: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Assigned IPv6 subnet prefix.',
                  }),
                ),
                address: Schema.String.annotate({
                  description: 'IPv6 address assigned to the MX on the VLAN.',
                }),
                linkLocal: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Link-local address.' }),
                    ),
                  }).annotate({ description: 'IPv6 link-local address.' }),
                ),
                solicitedNodeMulticast: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Solicited-node multicast address.',
                      }),
                    ),
                  }).annotate({ description: 'IPv6 solicited-node multicast address.' }),
                ),
              }).annotate({ description: 'IPv6 assignment details for the VLAN.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceRadioSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          rfProfileId: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]).annotate({
                  description: 'Manual channel for 2.4 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 2.4 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                ]).annotate({ description: 'Manual channel for 5 GHz' }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.Literals([0, 20, 40, 80, 160]).annotate({
                  description: 'Manual channel width for 5 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 5 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceRadioSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          rfProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            }),
          ),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ).annotate({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz.' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ]),
                ).annotate({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.NullOr(Schema.Literals([0, 20, 40, 80, 160])).annotate({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          rfProfileId: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]).annotate({
                  description: 'Manual channel for 2.4 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 2.4 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                ]).annotate({ description: 'Manual channel for 5 GHz' }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.Literals([0, 20, 40, 80, 160]).annotate({
                  description: 'Manual channel width for 5 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 5 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialApplianceUplinksSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaces: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                wan1: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether VLAN tagging is enabled.',
                          }),
                        ),
                        vlanId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The ID of the VLAN to use for VLAN tagging.',
                          }),
                        ),
                      }).annotate({ description: 'VLAN tagging settings.' }),
                    ),
                    svis: Schema.optionalKey(
                      Schema.Struct({
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Gateway IP address when in static mode.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                        ),
                      }).annotate({ description: 'SVI settings by protocol.' }),
                    ),
                    pppoe: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for PPPoE authentication.',
                              }),
                            ),
                          }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                        ),
                      }).annotate({ description: 'Configuration options for PPPoE.' }),
                    ),
                    transition: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                            description:
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          }).annotate({
                            description: 'Settings for IPoE transition Authentication.',
                          }),
                        ),
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Static IPv4 information used for host origination and NAT44 translation',
                                  }),
                                ),
                              }).annotate({
                                description: 'Static IPv4 settings for the IPoE transition.',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv4 specific settings for the IPoE transition.',
                          }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            borderRelay: Schema.optionalKey(
                              Schema.Struct({
                                mode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Mode selection for the border relay for the IPoE transition.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'CIDR for the border relay for the IPoE transition authentication.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Settings for the border relay for the  IPoE transition Authentication.',
                              }),
                            ),
                            interfaceId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv6 specific settings for the IPoE transition.',
                          }),
                        ),
                        isp: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'ISP name for the IPoE transition.',
                              }),
                            ),
                          }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                        ),
                        map: Schema.optionalKey(
                          Schema.Struct({
                            rules: Schema.optionalKey(
                              Schema.Struct({
                                source: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                  ).annotate({ description: 'How MAP rules are obtained.' }),
                                ),
                                entries: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      ipv6: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(128),
                                                ).annotate({
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv6 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv6 settings used by the MAP rule.',
                                        }),
                                      ),
                                      ipv4: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(32),
                                                ).annotate({
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv4 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv4 settings used by the MAP rule.',
                                        }),
                                      ),
                                      borderRelay: Schema.optionalKey(
                                        Schema.Struct({
                                          address: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description: 'IPv6 border relay address for MAP-E.',
                                            }),
                                          ),
                                          prefix: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'MAP border relay address or prefix.',
                                        }),
                                      ),
                                      eaBitLength: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(48),
                                        ).annotate({
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                      ),
                                      psIdOffset: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(15),
                                        ).annotate({ description: 'PSID offset (0-15).' }),
                                      ),
                                    }),
                                  )
                                    .check(Schema.isMaxLength(1))
                                    .annotate({ description: 'Manual MAP rules.' }),
                                ),
                              }).annotate({
                                description: 'MAP rule source and manual rule entries.',
                              }),
                            ),
                            draft: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean).annotate({
                                    description: 'Whether MAP-E draft mode is enabled.',
                                  }),
                                ),
                              }).annotate({ description: 'MAP-E draft mode.' }),
                            ),
                          }).annotate({
                            description: 'MAP-E/MAP-T settings for the IPoE transition.',
                          }),
                        ),
                      }).annotate({
                        description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                      }),
                    ),
                  }).annotate({ description: 'WAN 1 settings.' }),
                ),
                wan2: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether VLAN tagging is enabled.',
                          }),
                        ),
                        vlanId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The ID of the VLAN to use for VLAN tagging.',
                          }),
                        ),
                      }).annotate({ description: 'VLAN tagging settings.' }),
                    ),
                    svis: Schema.optionalKey(
                      Schema.Struct({
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Gateway IP address when in static mode.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                        ),
                      }).annotate({ description: 'SVI settings by protocol.' }),
                    ),
                    pppoe: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for PPPoE authentication.',
                              }),
                            ),
                          }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                        ),
                      }).annotate({ description: 'Configuration options for PPPoE.' }),
                    ),
                    transition: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                            description:
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          }).annotate({
                            description: 'Settings for IPoE transition Authentication.',
                          }),
                        ),
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Static IPv4 information used for host origination and NAT44 translation',
                                  }),
                                ),
                              }).annotate({
                                description: 'Static IPv4 settings for the IPoE transition.',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv4 specific settings for the IPoE transition.',
                          }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            borderRelay: Schema.optionalKey(
                              Schema.Struct({
                                mode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Mode selection for the border relay for the IPoE transition.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'CIDR for the border relay for the IPoE transition authentication.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Settings for the border relay for the  IPoE transition Authentication.',
                              }),
                            ),
                            interfaceId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv6 specific settings for the IPoE transition.',
                          }),
                        ),
                        isp: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'ISP name for the IPoE transition.',
                              }),
                            ),
                          }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                        ),
                        map: Schema.optionalKey(
                          Schema.Struct({
                            rules: Schema.optionalKey(
                              Schema.Struct({
                                source: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                  ).annotate({ description: 'How MAP rules are obtained.' }),
                                ),
                                entries: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      ipv6: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(128),
                                                ).annotate({
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv6 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv6 settings used by the MAP rule.',
                                        }),
                                      ),
                                      ipv4: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(32),
                                                ).annotate({
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv4 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv4 settings used by the MAP rule.',
                                        }),
                                      ),
                                      borderRelay: Schema.optionalKey(
                                        Schema.Struct({
                                          address: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description: 'IPv6 border relay address for MAP-E.',
                                            }),
                                          ),
                                          prefix: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'MAP border relay address or prefix.',
                                        }),
                                      ),
                                      eaBitLength: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(48),
                                        ).annotate({
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                      ),
                                      psIdOffset: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(15),
                                        ).annotate({ description: 'PSID offset (0-15).' }),
                                      ),
                                    }),
                                  )
                                    .check(Schema.isMaxLength(1))
                                    .annotate({ description: 'Manual MAP rules.' }),
                                ),
                              }).annotate({
                                description: 'MAP rule source and manual rule entries.',
                              }),
                            ),
                            draft: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean).annotate({
                                    description: 'Whether MAP-E draft mode is enabled.',
                                  }),
                                ),
                              }).annotate({ description: 'MAP-E draft mode.' }),
                            ),
                          }).annotate({
                            description: 'MAP-E/MAP-T settings for the IPoE transition.',
                          }),
                        ),
                      }).annotate({
                        description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                      }),
                    ),
                  }).annotate({ description: 'WAN 2 settings.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['wan1', 'wan2'].includes(key) ||
                      Schema.is(
                        Schema.toEncoded(
                          Schema.Struct({
                            mtu: Schema.optionalKey(
                              Schema.Struct({
                                limit: Schema.NullOr(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1280),
                                    Schema.isLessThanOrEqualTo(1500),
                                  ),
                                ).annotate({
                                  description:
                                    'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                                }),
                              }).annotate({ description: 'Configuration options for MTU.' }),
                            ),
                          }).annotate({
                            description: 'Settings for an additional wired WAN interface.',
                          }),
                        ),
                      )(value),
                  ),
                ),
              )
              .annotate({ description: 'Interface settings.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialApplianceUplinksSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          interfaces: Schema.StructWithRest(
            Schema.Struct({
              wan1: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                  ),
                  vlanTagging: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether VLAN tagging is enabled.',
                        }),
                      ),
                      vlanId: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    }).annotate({ description: 'VLAN tagging settings.' }),
                  ),
                  svis: Schema.optionalKey(
                    Schema.Struct({
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address and subnet mask when in static mode.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Gateway IP address when in static mode.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                      ),
                    }).annotate({ description: 'SVI settings by protocol.' }),
                  ),
                  pppoe: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether PPPoE authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Username for PPPoE authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                      ),
                    }).annotate({ description: 'Configuration options for PPPoE.' }),
                  ),
                  transition: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Username for IPoE transition authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({
                          description: 'Settings for IPoE transition Authentication.',
                        }),
                      ),
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          local: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                }),
                              ),
                            }).annotate({
                              description: 'Static IPv4 settings for the IPoE transition.',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv4 specific settings for the IPoE transition.',
                        }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          borderRelay: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                }),
                              ),
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            }),
                          ),
                          interfaceId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv6 specific settings for the IPoE transition.',
                        }),
                      ),
                      isp: Schema.optionalKey(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ISP name for the IPoE transition.',
                            }),
                          ),
                        }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                      ),
                      map: Schema.optionalKey(
                        Schema.Struct({
                          rules: Schema.optionalKey(
                            Schema.Struct({
                              source: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                ).annotate({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                }),
                              ),
                              entries: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    ipv6: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv6 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(128),
                                        ).annotate({ description: 'IPv6 prefix length (0-128).' }),
                                      }).annotate({
                                        description: 'IPv6 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv6 settings used by the MAP rule.',
                                    }),
                                    ipv4: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv4 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(32),
                                        ).annotate({ description: 'IPv4 prefix length (0-32).' }),
                                      }).annotate({
                                        description: 'IPv4 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv4 settings used by the MAP rule.',
                                    }),
                                    borderRelay: Schema.Struct({
                                      address: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description: 'IPv6 border relay address for MAP-E.',
                                        }),
                                      ),
                                      prefix: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description:
                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                        }),
                                      ),
                                    }).annotate({
                                      description: 'MAP border relay address or prefix.',
                                    }),
                                    eaBitLength: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(48),
                                    ).annotate({
                                      description: 'Embedded address bit length (0-48).',
                                    }),
                                    psIdOffset: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(15),
                                    ).annotate({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                  .check(Schema.isMaxLength(1))
                                  .annotate({
                                    description:
                                      'Manual MAP rules. At most one entry is supported.',
                                  }),
                              ),
                            }).annotate({
                              description: 'MAP rule source and manual rule entries.',
                            }),
                          ),
                          draft: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(
                                Schema.NullOr(Schema.Boolean).annotate({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                }),
                              ),
                            }).annotate({ description: 'MAP-E draft mode.' }),
                          ),
                        }).annotate({
                          description: 'MAP-E/MAP-T settings for the IPoE transition.',
                        }),
                      ),
                    }).annotate({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    }),
                  ),
                }).annotate({ description: 'WAN 1 settings.' }),
              ),
              wan2: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                  ),
                  vlanTagging: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether VLAN tagging is enabled.',
                        }),
                      ),
                      vlanId: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    }).annotate({ description: 'VLAN tagging settings.' }),
                  ),
                  svis: Schema.optionalKey(
                    Schema.Struct({
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address and subnet mask when in static mode.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Gateway IP address when in static mode.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                      ),
                    }).annotate({ description: 'SVI settings by protocol.' }),
                  ),
                  pppoe: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether PPPoE authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Username for PPPoE authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                      ),
                    }).annotate({ description: 'Configuration options for PPPoE.' }),
                  ),
                  transition: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Username for IPoE transition authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({
                          description: 'Settings for IPoE transition Authentication.',
                        }),
                      ),
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          local: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                }),
                              ),
                            }).annotate({
                              description: 'Static IPv4 settings for the IPoE transition.',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv4 specific settings for the IPoE transition.',
                        }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          borderRelay: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                }),
                              ),
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            }),
                          ),
                          interfaceId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv6 specific settings for the IPoE transition.',
                        }),
                      ),
                      isp: Schema.optionalKey(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ISP name for the IPoE transition.',
                            }),
                          ),
                        }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                      ),
                      map: Schema.optionalKey(
                        Schema.Struct({
                          rules: Schema.optionalKey(
                            Schema.Struct({
                              source: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                ).annotate({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                }),
                              ),
                              entries: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    ipv6: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv6 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(128),
                                        ).annotate({ description: 'IPv6 prefix length (0-128).' }),
                                      }).annotate({
                                        description: 'IPv6 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv6 settings used by the MAP rule.',
                                    }),
                                    ipv4: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv4 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(32),
                                        ).annotate({ description: 'IPv4 prefix length (0-32).' }),
                                      }).annotate({
                                        description: 'IPv4 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv4 settings used by the MAP rule.',
                                    }),
                                    borderRelay: Schema.Struct({
                                      address: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description: 'IPv6 border relay address for MAP-E.',
                                        }),
                                      ),
                                      prefix: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description:
                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                        }),
                                      ),
                                    }).annotate({
                                      description: 'MAP border relay address or prefix.',
                                    }),
                                    eaBitLength: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(48),
                                    ).annotate({
                                      description: 'Embedded address bit length (0-48).',
                                    }),
                                    psIdOffset: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(15),
                                    ).annotate({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                  .check(Schema.isMaxLength(1))
                                  .annotate({
                                    description:
                                      'Manual MAP rules. At most one entry is supported.',
                                  }),
                              ),
                            }).annotate({
                              description: 'MAP rule source and manual rule entries.',
                            }),
                          ),
                          draft: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(
                                Schema.NullOr(Schema.Boolean).annotate({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                }),
                              ),
                            }).annotate({ description: 'MAP-E draft mode.' }),
                          ),
                        }).annotate({
                          description: 'MAP-E/MAP-T settings for the IPoE transition.',
                        }),
                      ),
                    }).annotate({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    }),
                  ),
                }).annotate({ description: 'WAN 2 settings.' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['wan1', 'wan2'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.Struct({
                          mtu: Schema.optionalKey(
                            Schema.Struct({
                              limit: Schema.NullOr(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1280),
                                  Schema.isLessThanOrEqualTo(1500),
                                ),
                              ).annotate({
                                description:
                                  'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                              }),
                            }).annotate({ description: 'Configuration options for MTU.' }),
                          ),
                        }).annotate({
                          description: 'Settings for an additional wired WAN interface.',
                        }),
                      ),
                    )(value),
                ),
              ),
            )
            .annotate({ description: 'Interface settings.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaces: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                wan1: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether VLAN tagging is enabled.',
                          }),
                        ),
                        vlanId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The ID of the VLAN to use for VLAN tagging.',
                          }),
                        ),
                      }).annotate({ description: 'VLAN tagging settings.' }),
                    ),
                    svis: Schema.optionalKey(
                      Schema.Struct({
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Gateway IP address when in static mode.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                        ),
                      }).annotate({ description: 'SVI settings by protocol.' }),
                    ),
                    pppoe: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for PPPoE authentication.',
                              }),
                            ),
                          }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                        ),
                      }).annotate({ description: 'Configuration options for PPPoE.' }),
                    ),
                    transition: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                            description:
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          }).annotate({
                            description: 'Settings for IPoE transition Authentication.',
                          }),
                        ),
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Static IPv4 information used for host origination and NAT44 translation',
                                  }),
                                ),
                              }).annotate({
                                description: 'Static IPv4 settings for the IPoE transition.',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv4 specific settings for the IPoE transition.',
                          }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            borderRelay: Schema.optionalKey(
                              Schema.Struct({
                                mode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Mode selection for the border relay for the IPoE transition.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'CIDR for the border relay for the IPoE transition authentication.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Settings for the border relay for the  IPoE transition Authentication.',
                              }),
                            ),
                            interfaceId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv6 specific settings for the IPoE transition.',
                          }),
                        ),
                        isp: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'ISP name for the IPoE transition.',
                              }),
                            ),
                          }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                        ),
                        map: Schema.optionalKey(
                          Schema.Struct({
                            rules: Schema.optionalKey(
                              Schema.Struct({
                                source: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                  ).annotate({ description: 'How MAP rules are obtained.' }),
                                ),
                                entries: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      ipv6: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(128),
                                                ).annotate({
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv6 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv6 settings used by the MAP rule.',
                                        }),
                                      ),
                                      ipv4: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(32),
                                                ).annotate({
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv4 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv4 settings used by the MAP rule.',
                                        }),
                                      ),
                                      borderRelay: Schema.optionalKey(
                                        Schema.Struct({
                                          address: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description: 'IPv6 border relay address for MAP-E.',
                                            }),
                                          ),
                                          prefix: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'MAP border relay address or prefix.',
                                        }),
                                      ),
                                      eaBitLength: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(48),
                                        ).annotate({
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                      ),
                                      psIdOffset: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(15),
                                        ).annotate({ description: 'PSID offset (0-15).' }),
                                      ),
                                    }),
                                  )
                                    .check(Schema.isMaxLength(1))
                                    .annotate({ description: 'Manual MAP rules.' }),
                                ),
                              }).annotate({
                                description: 'MAP rule source and manual rule entries.',
                              }),
                            ),
                            draft: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean).annotate({
                                    description: 'Whether MAP-E draft mode is enabled.',
                                  }),
                                ),
                              }).annotate({ description: 'MAP-E draft mode.' }),
                            ),
                          }).annotate({
                            description: 'MAP-E/MAP-T settings for the IPoE transition.',
                          }),
                        ),
                      }).annotate({
                        description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                      }),
                    ),
                  }).annotate({ description: 'WAN 1 settings.' }),
                ),
                wan2: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                    ),
                    vlanTagging: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether VLAN tagging is enabled.',
                          }),
                        ),
                        vlanId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The ID of the VLAN to use for VLAN tagging.',
                          }),
                        ),
                      }).annotate({ description: 'VLAN tagging settings.' }),
                    ),
                    svis: Schema.optionalKey(
                      Schema.Struct({
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP address and subnet mask when in static mode.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Gateway IP address when in static mode.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            assignmentMode: Schema.optionalKey(
                              Schema.Literals(['dynamic', 'static']).annotate({
                                description:
                                  'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                              }),
                            ),
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Static gateway that will override the one received by autoconf.',
                              }),
                            ),
                            nameservers: Schema.optionalKey(
                              Schema.Struct({
                                addresses: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                  }),
                                ),
                              }).annotate({ description: 'The nameserver settings for this SVI.' }),
                            ),
                          }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                        ),
                      }).annotate({ description: 'SVI settings by protocol.' }),
                    ),
                    pppoe: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether PPPoE authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for PPPoE authentication.',
                              }),
                            ),
                          }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                        ),
                      }).annotate({ description: 'Configuration options for PPPoE.' }),
                    ),
                    transition: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                            description:
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                          }),
                        ),
                        authentication: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether IPoE transition  authentication is enabled.',
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Username for IPoE transition authentication.',
                              }),
                            ),
                          }).annotate({
                            description: 'Settings for IPoE transition Authentication.',
                          }),
                        ),
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Static IPv4 information used for host origination and NAT44 translation',
                                  }),
                                ),
                              }).annotate({
                                description: 'Static IPv4 settings for the IPoE transition.',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv4 specific settings for the IPoE transition.',
                          }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            borderRelay: Schema.optionalKey(
                              Schema.Struct({
                                mode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Mode selection for the border relay for the IPoE transition.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'CIDR for the border relay for the IPoE transition authentication.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Settings for the border relay for the  IPoE transition Authentication.',
                              }),
                            ),
                            interfaceId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                              }),
                            ),
                          }).annotate({
                            description: 'IPv6 specific settings for the IPoE transition.',
                          }),
                        ),
                        isp: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'ISP name for the IPoE transition.',
                              }),
                            ),
                          }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                        ),
                        map: Schema.optionalKey(
                          Schema.Struct({
                            rules: Schema.optionalKey(
                              Schema.Struct({
                                source: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                  ).annotate({ description: 'How MAP rules are obtained.' }),
                                ),
                                entries: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      ipv6: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv6 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(128),
                                                ).annotate({
                                                  description: 'IPv6 prefix length (0-128).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv6 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv6 settings used by the MAP rule.',
                                        }),
                                      ),
                                      ipv4: Schema.optionalKey(
                                        Schema.Struct({
                                          prefix: Schema.optionalKey(
                                            Schema.Struct({
                                              address: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'IPv4 network address used by the MAP rule, without the prefix length.',
                                                }),
                                              ),
                                              length: Schema.optionalKey(
                                                Schema.Number.check(
                                                  Schema.isInt(),
                                                  Schema.isGreaterThanOrEqualTo(0),
                                                  Schema.isLessThanOrEqualTo(32),
                                                ).annotate({
                                                  description: 'IPv4 prefix length (0-32).',
                                                }),
                                              ),
                                            }).annotate({
                                              description: 'IPv4 prefix used by the MAP rule.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'IPv4 settings used by the MAP rule.',
                                        }),
                                      ),
                                      borderRelay: Schema.optionalKey(
                                        Schema.Struct({
                                          address: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description: 'IPv6 border relay address for MAP-E.',
                                            }),
                                          ),
                                          prefix: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                            }),
                                          ),
                                        }).annotate({
                                          description: 'MAP border relay address or prefix.',
                                        }),
                                      ),
                                      eaBitLength: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(48),
                                        ).annotate({
                                          description: 'Embedded address bit length (0-48).',
                                        }),
                                      ),
                                      psIdOffset: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(15),
                                        ).annotate({ description: 'PSID offset (0-15).' }),
                                      ),
                                    }),
                                  )
                                    .check(Schema.isMaxLength(1))
                                    .annotate({ description: 'Manual MAP rules.' }),
                                ),
                              }).annotate({
                                description: 'MAP rule source and manual rule entries.',
                              }),
                            ),
                            draft: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean).annotate({
                                    description: 'Whether MAP-E draft mode is enabled.',
                                  }),
                                ),
                              }).annotate({ description: 'MAP-E draft mode.' }),
                            ),
                          }).annotate({
                            description: 'MAP-E/MAP-T settings for the IPoE transition.',
                          }),
                        ),
                      }).annotate({
                        description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                      }),
                    ),
                  }).annotate({ description: 'WAN 2 settings.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['wan1', 'wan2'].includes(key) ||
                      Schema.is(
                        Schema.toEncoded(
                          Schema.Struct({
                            mtu: Schema.optionalKey(
                              Schema.Struct({
                                limit: Schema.NullOr(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1280),
                                    Schema.isLessThanOrEqualTo(1500),
                                  ),
                                ).annotate({
                                  description:
                                    'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                                }),
                              }).annotate({ description: 'Configuration options for MTU.' }),
                            ),
                          }).annotate({
                            description: 'Settings for an additional wired WAN interface.',
                          }),
                        ),
                      )(value),
                  ),
                ),
              )
              .annotate({ description: 'Interface settings.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialApplianceVmxAuthenticationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The newly generated authentication token for the vMX instance',
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expiration time for the token, in ISO 8601 format',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialBlinkLeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
            }),
          ),
          period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
            }),
          ),
          duty: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
            }),
          ),
          period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
            }),
          ),
          duty: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsLive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ts: Schema.optionalKey(Schema.String.annotate({ description: 'The current time' })),
          zones: Schema.optionalKey(
            Schema.Struct({
              zoneId: Schema.optionalKey(
                Schema.Struct({
                  person: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The count per type, dynamic',
                    }),
                  ),
                }).annotate({ description: 'The zone state, dynamic' }),
              ),
            }).annotate({ description: 'The zones state' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(604800),
            ),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            startTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The start time' }),
            ),
            endTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The end time' }),
            ),
            zoneId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'The zone id' }),
            ),
            entrances: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of sentrances',
              }),
            ),
            averageCount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The average count' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            startTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The start time' }),
            ),
            endTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The end time' }),
            ),
            zoneId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'The zone id' }),
            ),
            entrances: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of entrances',
              }),
            ),
            averageCount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The average count' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZones: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'The zone ID' })),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'The zone type' })),
            label: Schema.optionalKey(Schema.String.annotate({ description: 'The zone label' })),
            regionOfInterest: Schema.optionalKey(
              Schema.Struct({
                x0: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The x0 coordinate' }),
                ),
                y0: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The y0 coordinate' }),
                ),
                x1: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The x1 coordinate' }),
                ),
                y1: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The y1 coordinate' }),
                ),
              }).annotate({ description: 'The region of interest' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZonesZoneIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          zoneId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(50400),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            startTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The start time' }),
            ),
            endTs: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The end time' }),
            ),
            entrances: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of entrances',
              }),
            ),
            averageCount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The average count' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraClip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          startTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          imagerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Url for the snapshot' })),
          expiry: Schema.optionalKey(
            Schema.String.annotate({ description: 'Expiration details for snapshot image access' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraCustomAnalytics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether custom analytics is enabled' }),
          ),
          artifactId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom analytics artifact ID' }),
          ),
          parameters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the parameter' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: 'Value of the parameter' }),
                ),
              }),
            ).annotate({ description: 'Parameters for the custom analytics workload' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraCustomAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable custom analytics' }),
          ),
          artifactId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the custom analytics artifact' }),
          ),
          parameters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'Name of the parameter' }),
                value: Schema.String.annotate({ description: 'Value of the parameter' }),
              }),
            ).annotate({ description: 'Parameters for the custom analytics workload' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether custom analytics is enabled' }),
          ),
          artifactId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom analytics artifact ID' }),
          ),
          parameters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the parameter' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: 'Value of the parameter' }),
                ),
              }),
            ).annotate({ description: 'Parameters for the custom analytics workload' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCameraGenerateSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            }),
          ),
          fullframe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Url for the snapshot' })),
          expiry: Schema.optionalKey(
            Schema.String.annotate({ description: 'Expiration details for snapshot image access' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraQualityAndRetention: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Quality and retention profile ID; null if not using a profile',
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether motion-based retention is enabled' }),
          ),
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether audio recording is enabled' }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether restricted bandwidth mode is enabled',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Motion detector version',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraQualityAndRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
            }),
          ),
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.Literals(['Enhanced', 'High', 'Standard', 'Ultra']).annotate({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.Literals([
              '1080x1080',
              '1280x720',
              '1920x1080',
              '2112x2112',
              '2688x1512',
              '2880x2880',
              '3840x2160',
            ]).annotate({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Quality and retention profile ID; null if not using a profile',
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether motion-based retention is enabled' }),
          ),
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether audio recording is enabled' }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether restricted bandwidth mode is enabled',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Motion detector version',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraSense: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether MV Sense is enabled on the camera' }),
          ),
          mqttBrokerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the MQTT broker; null if MQTT is disabled',
            }),
          ),
          mqttTopics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'MQTT topics the camera publishes to',
            }),
          ),
          audioDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether audio detection is enabled' }),
              ),
            }).annotate({ description: 'Audio detection configuration' }),
          ),
          detectionModelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the object detection model',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraSense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          senseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
            }),
          ),
          mqttBrokerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
            }),
          ),
          audioDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                }),
              ),
            }).annotate({ description: 'The details of the audio detection config.' }),
          ),
          detectionModelId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the object detection model' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether MV Sense is enabled on the camera' }),
          ),
          mqttBrokerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the MQTT broker; null if MQTT is disabled',
            }),
          ),
          mqttTopics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'MQTT topics the camera publishes to',
            }),
          ),
          audioDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether audio detection is enabled' }),
              ),
            }).annotate({ description: 'Audio detection configuration' }),
          ),
          detectionModelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the object detection model',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraSenseObjectDetectionModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Model ID' })),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Model description' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraVideoSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
          rtspUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'External rstp url. Will only be returned if external rtsp stream is exposed',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraVideoSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
          rtspUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'External rstp url. Will only be returned if external rtsp stream is exposed',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraVideoLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to the camera video stream' }),
          ),
          visionUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to the Meraki Vision camera view' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraWirelessProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              primary: Schema.optionalKey(
                Schema.String.annotate({ description: 'Primary wireless profile ID' }),
              ),
              secondary: Schema.optionalKey(
                Schema.String.annotate({ description: 'Secondary wireless profile ID' }),
              ),
              backup: Schema.optionalKey(
                Schema.String.annotate({ description: 'Backup wireless profile ID' }),
              ),
            }).annotate({ description: 'IDs of assigned wireless profiles' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraWirelessProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          ids: Schema.Struct({
            primary: Schema.NullOr(Schema.String).annotate({
              description: 'The id of the primary wireless profile',
            }),
            secondary: Schema.NullOr(Schema.String).annotate({
              description: 'The id of the secondary wireless profile',
            }),
            backup: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The id of the backup wireless profile',
              }),
            ),
          }).annotate({
            description: 'The ids of the wireless profile to assign to the given camera',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Struct({
              primary: Schema.optionalKey(
                Schema.String.annotate({ description: 'Primary wireless profile ID' }),
              ),
              secondary: Schema.optionalKey(
                Schema.String.annotate({ description: 'Secondary wireless profile ID' }),
              ),
              backup: Schema.optionalKey(
                Schema.String.annotate({ description: 'Backup wireless profile ID' }),
              ),
            }).annotate({ description: 'IDs of assigned wireless profiles' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGeolocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          enabled: Schema.Boolean.annotate({
            description:
              'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether geolocation is enabled for the device',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularSims: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sims: Schema.Array(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                }),
              ),
              iccid: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Integrated Circuit Card Identification Number',
                }),
              ),
              imsi: Schema.optionalKey(
                Schema.String.annotate({ description: 'International Mobile Subscriber Identity' }),
              ),
              msisdn: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Mobile Station Integrated Services Digital Network',
                }),
              ),
              isPrimary: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              }),
              status: Schema.optionalKey(
                Schema.Literals([
                  'PIN required',
                  'PUK required',
                  'active',
                  'inserted',
                  'not inserted',
                  'standby',
                  'unknown',
                ]).annotate({ description: 'Status of the SIM card.' }),
              ),
              apns: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'APN name.' }),
                  allowedIpTypes: Schema.Array(Schema.String).annotate({
                    description:
                      "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                  }),
                  authentication: Schema.Struct({
                    type: Schema.Literals(['chap', 'none', 'pap'])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                      .annotate({ description: 'APN auth type.' }),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'APN username, if type is set.' }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                      }),
                    ),
                  }).annotate({ description: 'APN authentication configurations.' }),
                }),
              )
                .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                .annotate({
                  description: 'APN configurations. If empty, the default APN will be used.',
                }),
              ips: Schema.Array(
                Schema.Struct({
                  translation: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literal('464XLAT').annotate({
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['active', 'inactive', 'unknown']).annotate({
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                        }),
                      ),
                    }).annotate({
                      description: 'IP translation state for this cellular data connection.',
                    }),
                  ),
                }),
              )
                .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                .annotate({ description: 'IP configurations for each cellular data connection.' }),
            }),
          ).annotate({
            description:
              'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          }),
          simOrdering: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            }),
          ),
          simFailover: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Failover to secondary SIM' }),
              ),
              timeout: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Failover timeout in seconds',
                }),
              ),
            }).annotate({ description: 'SIM Failover settings.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularSims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          sims: Schema.Array(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                }),
              ),
              isPrimary: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              }),
              apns: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'APN name.' }),
                  allowedIpTypes: Schema.Array(Schema.String).annotate({
                    description:
                      "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                  }),
                  authentication: Schema.Struct({
                    type: Schema.Literals(['chap', 'none', 'pap'])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                      .annotate({ description: 'APN auth type.' }),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'APN username, if type is set.' }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                      }),
                    ),
                  }).annotate({ description: 'APN authentication configurations.' }),
                }),
              ).annotate({
                description: 'APN configurations. If empty, the default APN will be used.',
              }),
              simOrder: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                }),
              ),
            }),
          ).annotate({
            description:
              'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          }),
          simOrdering: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            }),
          ),
          simFailover: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Failover to secondary SIM (optional)' }),
              ),
              timeout: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Failover timeout in seconds (optional)',
                }),
              ),
            }).annotate({ description: 'SIM Failover settings.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sims: Schema.Array(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                }),
              ),
              iccid: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Integrated Circuit Card Identification Number',
                }),
              ),
              imsi: Schema.optionalKey(
                Schema.String.annotate({ description: 'International Mobile Subscriber Identity' }),
              ),
              msisdn: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Mobile Station Integrated Services Digital Network',
                }),
              ),
              isPrimary: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              }),
              status: Schema.optionalKey(
                Schema.Literals([
                  'PIN required',
                  'PUK required',
                  'active',
                  'inserted',
                  'not inserted',
                  'standby',
                  'unknown',
                ]).annotate({ description: 'Status of the SIM card.' }),
              ),
              apns: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'APN name.' }),
                  allowedIpTypes: Schema.Array(Schema.String).annotate({
                    description:
                      "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                  }),
                  authentication: Schema.Struct({
                    type: Schema.Literals(['chap', 'none', 'pap'])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                      .annotate({ description: 'APN auth type.' }),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'APN username, if type is set.' }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                      }),
                    ),
                  }).annotate({ description: 'APN authentication configurations.' }),
                }),
              )
                .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                .annotate({
                  description: 'APN configurations. If empty, the default APN will be used.',
                }),
              ips: Schema.Array(
                Schema.Struct({
                  translation: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literal('464XLAT').annotate({
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['active', 'inactive', 'unknown']).annotate({
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                        }),
                      ),
                    }).annotate({
                      description: 'IP translation state for this cellular data connection.',
                    }),
                  ),
                }),
              )
                .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                .annotate({ description: 'IP configurations for each cellular data connection.' }),
            }),
          ).annotate({
            description:
              'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          }),
          simOrdering: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            }),
          ),
          simFailover: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Failover to secondary SIM' }),
              ),
              timeout: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Failover timeout in seconds',
                }),
              ),
            }).annotate({ description: 'SIM Failover settings.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCellularUplinksBandsMasksUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          slot: Schema.Literals(['sim1', 'sim2', 'sim3']).annotate({
            description: 'Required parameter for the SIM slot to update the cellular band mask for',
          }),
          type: Schema.Literals(['5GNSA', '5GSA', 'LTE']).annotate({
            description:
              'Required parameter for the signal type to update the cellular band mask for',
          }),
          masked: Schema.Array(Schema.String).annotate({
            description:
              "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bySlot: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                slot: Schema.optionalKey(
                  Schema.Literals(['sim1', 'sim2', 'sim3']).annotate({
                    description: 'SIM slot identifier',
                  }),
                ),
                bySignalType: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals(['5GNSA', '5GSA', 'LTE']).annotate({
                          description: 'Cellular connection type',
                        }),
                      ),
                      masked: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                        }),
                      ),
                      enabled: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                        }),
                      ),
                      supported: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
                  }),
                ),
              }),
            ).annotate({
              description: 'SIMs associated with the device. Maximum 3 SIM slots per device.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewayLan: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the MG.' }),
          ),
          deviceLanIp: Schema.optionalKey(
            Schema.String.annotate({ description: 'Lan IP of the MG' }),
          ),
          deviceSubnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subnet configuration of the MG.' }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
                ip: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The IP address you want to assign to a specific server or device',
                  }),
                ),
                mac: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  }),
                ),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Starting IP included in the reserved range of IPs',
                  }),
                ),
                end: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Ending IP included in the reserved range of IPs',
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Comment explaining the reserved IP range',
                  }),
                ),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewayLan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.String.annotate({
                  description: 'Starting IP included in the reserved range of IPs',
                }),
                end: Schema.String.annotate({
                  description: 'Ending IP included in the reserved range of IPs',
                }),
                comment: Schema.String.annotate({
                  description: 'Comment explaining the reserved IP range',
                }),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
                ip: Schema.String.annotate({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
                mac: Schema.String.annotate({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the MG.' }),
          ),
          deviceLanIp: Schema.optionalKey(
            Schema.String.annotate({ description: 'Lan IP of the MG' }),
          ),
          deviceSubnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subnet configuration of the MG.' }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
                ip: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The IP address you want to assign to a specific server or device',
                  }),
                ),
                mac: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  }),
                ),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Starting IP included in the reserved range of IPs',
                  }),
                ),
                end: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Ending IP included in the reserved range of IPs',
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Comment explaining the reserved IP range',
                  }),
                ),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewayPortForwardingRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name for the rule' }),
                ),
                lanIp: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                ),
                publicPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A port or port ranges that will be forwarded to the host on the LAN',
                  }),
                ),
                localPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                  }),
                ),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                protocol: Schema.optionalKey(Schema.String.annotate({ description: 'TCP or UDP' })),
                access: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  }),
                ),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewayPortForwardingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name for the rule' }),
                ),
                lanIp: Schema.String.annotate({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
                publicPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
                localPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                protocol: Schema.String.annotate({ description: 'TCP or UDP' }),
                access: Schema.String.annotate({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name for the rule' }),
                ),
                lanIp: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                ),
                publicPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A port or port ranges that will be forwarded to the host on the LAN',
                  }),
                ),
                localPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                  }),
                ),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                protocol: Schema.optionalKey(Schema.String.annotate({ description: 'TCP or UDP' })),
                access: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  }),
                ),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialCertificatesCertificateSerialRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          certificateSerial: Schema.String,
          reason: Schema.optionalKey(
            Schema.Literals([
              'aACompromise',
              'affiliationChanged',
              'cACompromise',
              'certificateHold',
              'cessationOfOperation',
              'keyCompromise',
              'privilegeWithdrawn',
              'removeFromCRL',
              'superseded',
              'unspecified',
            ]).annotate({
              description: 'Revocation reason per RFC 5280; omit to use `unspecified`',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable outcome' }),
          ),
          result: Schema.Struct({
            certificate: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Certificate ID' })),
              }).annotate({ description: 'Certificate reference' }),
            ),
            serial: Schema.optionalKey(
              Schema.String.annotate({ description: 'Device serial number' }),
            ),
            feature: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Literals(['openroaming', 'radsec', 'zigbee']).annotate({
                    description: 'Feature type',
                  }),
                ),
              }).annotate({ description: 'Feature this certificate served' }),
            ),
          }).annotate({ description: 'Revoked certificate details' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(2678400),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the client' })),
            mac: Schema.optionalKey(
              Schema.String.annotate({ description: 'The MAC address of the client' }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Short description of the client' }),
            ),
            mdnsName: Schema.optionalKey(
              Schema.String.annotate({ description: "The client's MDNS name" }),
            ),
            dhcpHostname: Schema.optionalKey(
              Schema.String.annotate({ description: "The client's DHCP hostname" }),
            ),
            user: Schema.optionalKey(
              Schema.String.annotate({ description: "The client user's name" }),
            ),
            ip: Schema.optionalKey(
              Schema.String.annotate({ description: 'The IP address of the client' }),
            ),
            vlan: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The client-assigned name of the VLAN the client is connected to',
              }),
            ),
            namedVlan: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The owner-assigned name of the VLAN the client is connected to',
              }),
            ),
            switchport: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the switchport with clients on it, if the device is a switch',
              }),
            ),
            adaptivePolicyGroup: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of the adaptive policy group' }),
            ),
            usage: Schema.optionalKey(
              Schema.Struct({
                sent: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: 'Usage sent by the client' }),
                ),
                recv: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: 'Usage received by the client' }),
                ),
              }).annotate({ description: 'Client usage data for sent and received' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsArpTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arpTableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the ARP table request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ARP table request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'ARP table request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the ARP table request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsArpTableArpTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, arpTableId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arpTableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the ARP table request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ARP table request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'ARP table request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the ARP table request.' }),
          ),
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ip: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The IP address of the ARP table entry' }),
                ),
                mac: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The MAC address of the ARP table entry' }),
                ),
                vlanId: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                  }),
                ),
                interface: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                  }),
                ),
                lastUpdatedAt: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                  }),
                ),
              }),
            ).annotate({ description: 'The ARP table entries' }),
          ),
          error: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An error message for a failed execution',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsCableTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          ports: Schema.Array(Schema.String).annotate({
            description:
              'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cableTestId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the cable test request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your cable test request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              ports: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of ports for which to perform the cable test.',
                }),
              ),
            }).annotate({ description: 'Cable test request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the cable test request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsCableTestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cableTestId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the cable test request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your cable test request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              ports: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of ports for which to perform the cable test.',
                }),
              ),
            }).annotate({ description: 'Cable test request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the cable test request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                port: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The port for which the test was performed.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['down', 'error', 'in-progress', 'up']).annotate({
                    description:
                      'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                  }),
                ),
                speedMbps: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                  }),
                ),
                error: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'If an error occurred during the cable test, the error message will be populated here.',
                  }),
                ),
                pairs: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      index: Schema.optionalKey(
                        Schema.Literals([0, 1, 2, 3]).annotate({
                          description: 'The index of the twisted pair tested.',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'abnormal',
                          'couplex',
                          'fail',
                          'forced',
                          'in-progress',
                          'invalid',
                          'not-supported',
                          'ok',
                          'open',
                          'open or short',
                          'short',
                          'short or abnormal',
                          'short or couplex',
                          'unknown',
                        ]).annotate({ description: 'The test result of the twisted pair tested.' }),
                      ),
                      lengthMeters: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The detected length of the twisted pair.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Results for each twisted pair within the cable.' }),
                ),
              }),
            ).annotate({
              description: 'Results of the cable test request, one for each requested port.',
            }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'An error message for a failed execution' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsLedsBlink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          duration: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The duration in seconds to blink LEDs.',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledsBlinkId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of led blink job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your leds blink request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the leds blink request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The duration to blink leds in seconds',
                }),
              ),
            }).annotate({ description: 'The parameters of the leds blink request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An error message for a failed Blink LEDs execution, if present',
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsLedsBlinkLedsBlinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, ledsBlinkId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledsBlinkId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of led blink job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your leds blink request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the leds blink request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The duration to blink leds in seconds',
                }),
              ),
            }).annotate({ description: 'The parameters of the leds blink request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An error message for a failed Blink LEDs execution, if present',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsMacTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macTableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the MAC table request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your MAC table request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              mac: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                }),
              ),
            }).annotate({ description: 'MAC table request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the MAC table request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsMacTableMacTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, macTableId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macTableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the MAC table request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your MAC table request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              mac: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                }),
              ),
            }).annotate({ description: 'MAC table request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the MAC table request.' }),
          ),
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                mac: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The MAC address of the MAC entry' }),
                ),
                port: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the interface of the MAC entry',
                  }),
                ),
                vlanId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The vlan id of the MAC entry',
                  }),
                ),
              }),
            ).annotate({ description: 'MAC address table entries' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'An error message for a failed execution' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsMulticastRouting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multicastRoutingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the Multicast routing request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your Multicast routing request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Multicast routing request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the Multicast routing request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsMulticastRoutingMulticastRoutingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, multicastRoutingId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multicastRoutingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the Multicast routing request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your Multicast routing request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Multicast routing request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the Multicast routing request.' }),
          ),
          interfaces: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ip: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Interface IP address' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Interface name' })),
                vrf: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                  }),
                ),
                vrfType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                  }),
                ),
                ipVersion: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                  }),
                ),
                subnet: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Subnet containing the interface' }),
                ),
                flags: Schema.optionalKey(
                  Schema.Array(
                    Schema.Literals(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM']),
                  ).annotate({ description: 'List of flags (unordered)' }),
                ),
                neighbors: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Array of PIM Neighbor IP Addresses',
                  }),
                ),
              }),
            ).annotate({ description: 'The interfaces that have PIM enabled' }),
          ),
          routes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                source: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Source IP or "Any"' }),
                ),
                group: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Group IP address' }),
                ),
                vrf: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                  }),
                ),
                ipVersion: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                  }),
                ),
                rendezvousPoint: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IP address of the rendezvous point' }),
                ),
                incomingInterfaceName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the Virtual Interface traffic is arriving on',
                  }),
                ),
                outgoingInterfaceNames: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Array of outgoing Virtual Interface names',
                  }),
                ),
                flags: Schema.optionalKey(
                  Schema.Array(
                    Schema.Literals([
                      'ASSERTED',
                      'CACHE',
                      'IIF_REG',
                      'NULL_OIF',
                      'PMBR',
                      'REG',
                      'REG_SUPP',
                      'RP',
                      'SG',
                      'SPT',
                      'WC',
                    ]),
                  ).annotate({ description: 'List of flags (unordered)' }),
                ),
              }),
            ).annotate({ description: 'The multicast routes' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the error.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          target: Schema.String.annotate({ description: 'FQDN, IPv4 or IPv6 address' }),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count parameter to pass to ping. [1..5], default 5',
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pingId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your ping request.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              target: Schema.optionalKey(
                Schema.String.annotate({ description: 'IP address or FQDN to ping' }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of pings to send. [1..5], default 5',
                }),
              ),
            }).annotate({ description: 'Ping request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the ping request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pingId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your ping request.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              target: Schema.optionalKey(
                Schema.String.annotate({ description: 'IP address or FQDN to ping' }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of pings to send. [1..5], default 5',
                }),
              ),
            }).annotate({ description: 'Ping request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the ping request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Struct({
              sent: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of packets sent',
                }),
              ),
              received: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of packets received',
                }),
              ),
              loss: Schema.optionalKey(
                Schema.Struct({
                  percentage: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Percentage of packets lost' }),
                  ),
                }).annotate({ description: 'Lost packets' }),
              ),
              latencies: Schema.optionalKey(
                Schema.Struct({
                  minimum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Minimum latency' }),
                  ),
                  average: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency' }),
                  ),
                  maximum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Maximum latency' }),
                  ),
                }).annotate({ description: 'Packet latency stats' }),
              ),
              replies: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    sequenceId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Sequence ID of the packet',
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Size of the packet in bytes',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'Latency of the packet in milliseconds' }),
                    ),
                  }),
                ).annotate({ description: 'Received packets' }),
              ),
            }).annotate({ description: 'Results of the ping request.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPingDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count parameter to pass to ping. [1..5], default 5',
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pingId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your ping request.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of pings to send. [1..5], default 5',
                }),
              ),
            }).annotate({ description: 'Ping request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the ping request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPingDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pingId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your ping request.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of pings to send. [1..5], default 5',
                }),
              ),
            }).annotate({ description: 'Ping request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the ping request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Struct({
              sent: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of packets sent',
                }),
              ),
              received: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of packets received',
                }),
              ),
              loss: Schema.optionalKey(
                Schema.Struct({
                  percentage: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Percentage of packets lost' }),
                  ),
                }).annotate({ description: 'Lost packets' }),
              ),
              latencies: Schema.optionalKey(
                Schema.Struct({
                  minimum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Minimum latency' }),
                  ),
                  average: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency' }),
                  ),
                  maximum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Maximum latency' }),
                  ),
                }).annotate({ description: 'Packet latency stats' }),
              ),
              replies: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    sequenceId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Sequence ID of the packet',
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Size of the packet in bytes',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'Latency of the packet in milliseconds' }),
                    ),
                  }),
                ).annotate({ description: 'Received packets' }),
              ),
            }).annotate({ description: 'Results of the ping request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPortsCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          ports: Schema.Array(Schema.String).annotate({
            description:
              'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cyclePortId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the cycle port request' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your cycle port request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              ports: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'A list of ports to cycle' }),
              ),
            }).annotate({ description: 'Cycle port request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the cycle port request' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPortsCycleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cyclePortId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the cycle port request' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your cycle port request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              ports: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'A list of ports to cycle' }),
              ),
            }).annotate({ description: 'Cycle port request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the cycle port request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An error message for a failed cycle port execution, if present',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPortsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the port status request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your port status request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Port status request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the port status request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPortsStatusJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the port status request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your port status request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Port status request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the port status request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                portId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The identifier for the port',
                  }),
                ),
                interface: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The full interface identifier for this port',
                      }),
                    ),
                    slot: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The slot for this port',
                      }),
                    ),
                    subslot: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The subslot for this port',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The leaf interface number for this port',
                      }),
                    ),
                  }).annotate({ description: 'The structured interface identifier for this port' }),
                ),
                speed: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The negotiated port speed' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['connected', 'disconnected']).annotate({
                    description: 'The current link status of the port',
                  }),
                ),
                duplex: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the port is in full-duplex mode',
                  }),
                ),
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the port is administratively enabled',
                  }),
                ),
                power: Schema.optionalKey(
                  Schema.Struct({
                    isDrawing: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether the port is drawing power' }),
                    ),
                  }).annotate({ description: 'Power state of the port' }),
                ),
              }),
            ).annotate({ description: 'Port status results' }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Any errors encountered while retrieving port status',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsPowerUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the power usage request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your power usage request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Power usage request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the power usage request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsPowerUsageJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the power usage request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your power usage request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Power usage request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the power usage request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Struct({
              instant: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Instantaneous device power usage measured when this job result was generated.',
                }),
              ),
              peak: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'Highest device power usage observed since the last reboot.',
                }),
              ),
              budget: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Total power reserved for the device, defined by hardware and system specifications.',
                }),
              ),
            }).annotate({
              description: 'Power values, in watts, reported by the device for this job result.',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Any errors encountered while retrieving power usage details',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRouteDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          type: Schema.Literal('BGP').annotate({
            description:
              "The type of the route provided. The only supported value for now is 'BGP'.",
          }),
          vrf: Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the route VRF.' }),
          }).annotate({ description: 'The route VRF to inspect.' }),
          destination: Schema.Struct({
            subnet: Schema.String.annotate({
              description: 'The route destination subnet, represented in CIDR format.',
            }),
          }).annotate({ description: 'The destination of the route provided' }),
          nextHop: Schema.Struct({
            address: Schema.String.annotate({
              description: 'The route next-hop represented in regular ip format.',
            }),
          }).annotate({ description: 'The next-hop-IP of the route provided.' }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the route details request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your route details request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number.' }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('BGP').annotate({
                  description: "The route type to inspect. The only supported value is 'BGP'.",
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the route VRF.' }),
                  ),
                }).annotate({ description: 'The route VRF to inspect.' }),
              ),
              destination: Schema.optionalKey(
                Schema.Struct({
                  subnet: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The destination subnet in CIDR format.',
                    }),
                  ),
                }).annotate({ description: 'The route destination to inspect.' }),
              ),
              nextHop: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The IP address of the next hop.' }),
                  ),
                }).annotate({ description: 'The next hop to inspect.' }),
              ),
            }).annotate({ description: 'Route details request parameters.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the route details request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRouteDetailsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the route details request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this URL to check the status of your route details request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number.' }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('BGP').annotate({
                  description: "The route type to inspect. The only supported value is 'BGP'.",
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the route VRF.' }),
                  ),
                }).annotate({ description: 'The route VRF to inspect.' }),
              ),
              destination: Schema.optionalKey(
                Schema.Struct({
                  subnet: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The destination subnet in CIDR format.',
                    }),
                  ),
                }).annotate({ description: 'The route destination to inspect.' }),
              ),
              nextHop: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The IP address of the next hop.' }),
                  ),
                }).annotate({ description: 'The next hop to inspect.' }),
              ),
            }).annotate({ description: 'Route details request parameters.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the route details request.' }),
          ),
          results: Schema.optionalKey(
            Schema.Struct({
              isActive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the device reports the route as active.',
                }),
              ),
              bgp: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(
                    Schema.Literals(['EBGP', 'IBGP']).annotate({
                      description: 'The BGP route type reported by the device.',
                    }),
                  ),
                  metrics: Schema.optionalKey(
                    Schema.Struct({
                      localPreference: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                        }),
                      ),
                      multiExitDiscriminator: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                        }),
                      ),
                      weight: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                        }),
                      ),
                    }).annotate({ description: 'BGP route metrics reported by the device.' }),
                  ),
                  autonomousSystem: Schema.optionalKey(
                    Schema.Struct({
                      path: Schema.optionalKey(
                        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                        }),
                      ),
                    }).annotate({
                      description: 'BGP autonomous system details reported by the device.',
                    }),
                  ),
                  communities: Schema.optionalKey(
                    Schema.Struct({
                      extended: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'Extended BGP community values reported by the device.',
                        }),
                      ),
                    }).annotate({ description: 'BGP community details reported by the device.' }),
                  ),
                }).annotate({ description: 'BGP route details returned by the device.' }),
              ),
            }).annotate({
              description: 'Route details returned by the device for this job result.',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Any errors encountered while retrieving route details.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRoutingTableLookups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals([
              'BGP',
              'EIGRP',
              'HSRP',
              'IGRP',
              'ISIS',
              'LISP',
              'NAT',
              'ND',
              'NHRP',
              'OMP',
              'OSPF',
              'RIP',
              'default WAN',
              'direct',
              'static',
            ]).annotate({ description: 'The type of route defined' }),
          ),
          destination: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The destination IP address to find a longest prefix match route',
                }),
              ),
              subnet: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The destination subnet in CIDR format to find matching routes',
                }),
              ),
            }).annotate({ description: 'The destination IP or subnet to lookup' }),
          ),
          nextHop: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP address of the next hop' }),
              ),
            }).annotate({ description: 'The next hop to lookup' }),
          ),
          vpn: Schema.optionalKey(
            Schema.Struct({
              peer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The Network ID of the VPN peer' }),
                  ),
                }).annotate({ description: 'The VPN peer to lookup' }),
              ),
            }).annotate({ description: 'VPN related search criteria' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                }),
              ),
            }).annotate({ description: 'Virtual routing and forwarding (VRF) search criteria' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the route table lookup request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your routing table lookup request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals([
                  'BGP',
                  'EIGRP',
                  'HSRP',
                  'IGRP',
                  'ISIS',
                  'LISP',
                  'NAT',
                  'ND',
                  'NHRP',
                  'OMP',
                  'OSPF',
                  'RIP',
                  'default WAN',
                  'direct',
                  'static',
                ]).annotate({ description: 'The type of route defined' }),
              ),
              destination: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The destination IP address to find a longest prefix match route',
                    }),
                  ),
                  subnet: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The destination subnet in CIDR format to find matching routes',
                    }),
                  ),
                }).annotate({ description: 'The destination details to lookup' }),
              ),
              nextHop: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The IP address of the next hop' }),
                  ),
                }).annotate({ description: 'The next hop to lookup' }),
              ),
              vpn: Schema.optionalKey(
                Schema.Struct({
                  peer: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The Network ID of the VPN peer' }),
                      ),
                    }).annotate({ description: 'The VPN peer to lookup' }),
                  ),
                }).annotate({ description: 'VPN related search criteria' }),
              ),
              vrf: Schema.optionalKey(
                Schema.Struct({
                  names: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                    }),
                  ),
                }).annotate({
                  description: 'Virtual routing and forwarding (VRF) search criteria',
                }),
              ),
            }).annotate({ description: 'Routing table lookup request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the routing table lookup request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRoutingTableLookupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the route table lookup request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your routing table lookup request.',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals([
                  'BGP',
                  'EIGRP',
                  'HSRP',
                  'IGRP',
                  'ISIS',
                  'LISP',
                  'NAT',
                  'ND',
                  'NHRP',
                  'OMP',
                  'OSPF',
                  'RIP',
                  'default WAN',
                  'direct',
                  'static',
                ]).annotate({ description: 'The type of route defined' }),
              ),
              destination: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The destination IP address to find a longest prefix match route',
                    }),
                  ),
                  subnet: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The destination subnet in CIDR format to find matching routes',
                    }),
                  ),
                }).annotate({ description: 'The destination details to lookup' }),
              ),
              nextHop: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The IP address of the next hop' }),
                  ),
                }).annotate({ description: 'The next hop to lookup' }),
              ),
              vpn: Schema.optionalKey(
                Schema.Struct({
                  peer: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The Network ID of the VPN peer' }),
                      ),
                    }).annotate({ description: 'The VPN peer to lookup' }),
                  ),
                }).annotate({ description: 'VPN related search criteria' }),
              ),
              vrf: Schema.optionalKey(
                Schema.Struct({
                  names: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                    }),
                  ),
                }).annotate({
                  description: 'Virtual routing and forwarding (VRF) search criteria',
                }),
              ),
            }).annotate({ description: 'Routing table lookup request parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the routing table lookup request.' }),
          ),
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Literals([
                    'BGP',
                    'EIGRP',
                    'HSRP',
                    'IGRP',
                    'ISIS',
                    'LISP',
                    'NAT',
                    'ND',
                    'NHRP',
                    'OMP',
                    'OSPF',
                    'RIP',
                    'default WAN',
                    'direct',
                    'static',
                  ]).annotate({ description: 'The type of route defined' }),
                ),
                subnet: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The subnet of the route in CIDR format' }),
                ),
                nextHops: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      number: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                        }),
                      ),
                      address: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The IP address of the next hop' }),
                      ),
                      vlan: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'VLAN ID' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'VLAN name' }),
                          ),
                        }).annotate({ description: 'The VLAN associated with this next hop' }),
                      ),
                      vpn: Schema.optionalKey(
                        Schema.Struct({
                          peer: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The Network ID of the VPN peer',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The name of the VPN peer' }),
                              ),
                            }).annotate({ description: 'The VPN peer details' }),
                          ),
                        }).annotate({
                          description: 'The VPN peer details, if the next hop is a VPN peer',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                  }),
                ),
                ipVersion: Schema.optionalKey(
                  Schema.Literals(['ipv4', 'ipv6']).annotate({
                    description: "The IP version of the route'",
                  }),
                ),
                vrf: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'VRF name' })),
                  }).annotate({ description: 'The VRF details for the route' }),
                ),
              }),
            ).annotate({ description: 'Routing table entries that match the search criteria' }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An error message for a failed execution',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsRoutingTableSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summaryId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the route table summary request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GET this url to check the status of your routing table summary request.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the routing table summary request.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsRoutingTableSummariesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summaryId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Id of the route table summary request. Used to check the status of the request.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GET this url to check the status of your routing table summary request.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the routing table summary request.' }),
          ),
          counts: Schema.optionalKey(
            Schema.Struct({
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of routes in the routing table',
                }),
              ),
              byVrf: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the VRF' }),
                    ),
                    byProtocol: Schema.optionalKey(
                      Schema.Struct({
                        ipv4: Schema.optionalKey(
                          Schema.Struct({
                            total: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'The total IPv4 route count in the VRF',
                              }),
                            ),
                          }).annotate({ description: 'The IPv4 counts in the VRF' }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.Struct({
                            total: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'The total IPv6 route count in the VRF',
                              }),
                            ),
                          }).annotate({ description: 'The IPv6 counts in the VRF' }),
                        ),
                      }).annotate({ description: 'Routing table counts by protocol' }),
                    ),
                  }),
                ).annotate({ description: 'Routing table counts by VRF' }),
              ),
            }).annotate({ description: 'Routing table summary counts' }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An error message for a failed execution',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsThroughputTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          throughputTestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of throughput test job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your throughput test request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the throughput test request' }),
          ),
          result: Schema.optionalKey(
            Schema.Struct({
              speeds: Schema.optionalKey(
                Schema.Struct({
                  downstream: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Shows the download speed from shard (Mbps)' }),
                  ),
                }).annotate({ description: 'Shows the speeds (Mbps)' }),
              ),
            }).annotate({ description: 'Result of the throughput test request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'The parameters of the throughput test request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the error.' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsThroughputTestThroughputTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, throughputTestId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          throughputTestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of throughput test job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your throughput test request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the throughput test request' }),
          ),
          result: Schema.optionalKey(
            Schema.Struct({
              speeds: Schema.optionalKey(
                Schema.Struct({
                  downstream: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Shows the download speed from shard (Mbps)' }),
                  ),
                }).annotate({ description: 'Shows the speeds (Mbps)' }),
              ),
            }).annotate({ description: 'Result of the throughput test request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'The parameters of the throughput test request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the error.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialLiveToolsWakeOnLan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          vlanId: Schema.Number.check(Schema.isInt()).annotate({
            description: "The target's VLAN (1 to 4094)",
          }),
          mac: Schema.String.annotate({ description: "The target's MAC address" }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wakeOnLanId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the Wake-on-LAN job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the Wake-on-LAN request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              vlanId: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: "The target's VLAN (1 to 4094)",
                }),
              ),
              mac: Schema.optionalKey(
                Schema.String.annotate({ description: "The target's MAC address" }),
              ),
            }).annotate({ description: 'The parameters of the Wake-on-LAN request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'An error message for a failed execution' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The status of the callback' }),
              ),
            }).annotate({ description: 'Information for callback used to send back results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLiveToolsWakeOnLanWakeOnLanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, wakeOnLanId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wakeOnLanId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the Wake-on-LAN job' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GET this url to check the status of your ping request',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]).annotate({ description: 'Status of the Wake-on-LAN request' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
              vlanId: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: "The target's VLAN (1 to 4094)",
                }),
              ),
              mac: Schema.optionalKey(
                Schema.String.annotate({ description: "The target's MAC address" }),
              ),
            }).annotate({ description: 'The parameters of the Wake-on-LAN request' }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'An error message for a failed execution' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLldpCdp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceMac: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source MAC address' }),
          ),
          ports: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                lldp: Schema.optionalKey(
                  Schema.Struct({
                    systemName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Device system name' }),
                    ),
                    systemDescription: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Device system description' }),
                    ),
                    portId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID for the port' }),
                    ),
                    chassisId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Chassis ID' }),
                    ),
                    managementVlan: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Management VLAN',
                      }),
                    ),
                    portVlan: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Port VLAN' }),
                    ),
                    managementAddress: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Management IP address' }),
                    ),
                    portDescription: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Port description' }),
                    ),
                    systemCapabilities: Schema.optionalKey(
                      Schema.String.annotate({ description: 'System capabilities' }),
                    ),
                    sourcePort: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Source port' }),
                    ),
                  }).annotate({ description: 'lldp information' }),
                ),
                cdp: Schema.optionalKey(
                  Schema.Struct({
                    platform: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Platform' }),
                    ),
                    deviceId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID for the device' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Model for the device' }),
                    ),
                    version: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Version for the device' }),
                    ),
                    portId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID for the port' }),
                    ),
                    nativeVlan: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Native VLAN' }),
                    ),
                    vtpManagementDomain: Schema.optionalKey(
                      Schema.String.annotate({ description: 'VTP management domain' }),
                    ),
                    capabilities: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Capabilities' }),
                    ),
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Management IP address' }),
                    ),
                    sourcePort: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Source port' }),
                    ),
                  }).annotate({ description: 'cdp information' }),
                ),
                deviceMac: Schema.optionalKey(
                  Schema.String.annotate({ description: 'MAC address for the device' }),
                ),
                device: Schema.optionalKey(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Dashboard Url for the device' }),
                    ),
                  }).annotate({ description: 'Associated device information' }),
                ),
              }).annotate({ description: 'lldp and/or cdp information, keyed by port' }),
            ).annotate({ description: 'Mapping of ports to lldp and/or cdp information' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialLossAndLatencyHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(2678400),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])),
          ip: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            startTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Start time of the sample' }),
            ),
            endTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'End time of the sample' }),
            ),
            lossPercent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Percentage of packets lost' }),
            ),
            latencyMs: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Latency in milliseconds' }),
            ),
            goodput: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of useful information bits delivered',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Jitter, in milliseconds' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialManagementInterface: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ddnsHostnames: Schema.optionalKey(
            Schema.Struct({
              activeDdnsHostname: Schema.optionalKey(
                Schema.String.annotate({ description: 'Active dynamic DNS hostname.' }),
              ),
              ddnsHostnameWan1: Schema.optionalKey(
                Schema.String.annotate({ description: 'WAN 1 dynamic DNS hostname.' }),
              ),
              ddnsHostnameWan2: Schema.optionalKey(
                Schema.String.annotate({ description: 'WAN 2 dynamic DNS hostname.' }),
              ),
            }).annotate({ description: 'Dynamic DNS hostnames.' }),
          ),
          wan1: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The name of the VRF.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                }),
              ),
            }).annotate({ description: 'WAN 1 settings' }),
          ),
          wan2: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The name of the VRF.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                }),
              ),
            }).annotate({ description: 'WAN 2 settings (only for MX devices)' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialManagementInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          wan1: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.Literals(['disabled', 'enabled', 'not configured']).annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
            }).annotate({ description: 'WAN 1 settings' }),
          ),
          wan2: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.Literals(['disabled', 'enabled', 'not configured']).annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
            }).annotate({ description: 'WAN 2 settings (only for MX devices)' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ddnsHostnames: Schema.optionalKey(
            Schema.Struct({
              activeDdnsHostname: Schema.optionalKey(
                Schema.String.annotate({ description: 'Active dynamic DNS hostname.' }),
              ),
              ddnsHostnameWan1: Schema.optionalKey(
                Schema.String.annotate({ description: 'WAN 1 dynamic DNS hostname.' }),
              ),
              ddnsHostnameWan2: Schema.optionalKey(
                Schema.String.annotate({ description: 'WAN 2 dynamic DNS hostname.' }),
              ),
            }).annotate({ description: 'Dynamic DNS hostnames.' }),
          ),
          wan1: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The name of the VRF.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                }),
              ),
            }).annotate({ description: 'WAN 1 settings' }),
          ),
          wan2: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
              vrf: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The name of the VRF.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'VRF associated with the management interface. If not provided, the default VRF is used.',
                }),
              ),
            }).annotate({ description: 'WAN 2 settings (only for MX devices)' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialReboot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Shows the success of the reboot' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorCommands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          operations: Schema.optionalKey(Schema.Array(Schema.String)),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(2592000),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            commandId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID to check the status of the command request',
              }),
            ),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time when the command was triggered' }),
            ),
            completedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time when the command was completed' }),
            ),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                adminId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the admin' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the admin' }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email of the admin' }),
                ),
              }).annotate({ description: 'Information about the admin who triggered the command' }),
            ),
            operation: Schema.optionalKey(
              Schema.Literals([
                'cycleDownstreamPower',
                'disableDownstreamPower',
                'enableDownstreamPower',
                'refreshData',
              ]).annotate({ description: 'Operation run on the sensor' }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['completed', 'failed', 'in_progress', 'pending']).annotate({
                description: 'Status of the command request',
              }),
            ),
            errors: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Array of errors if failed' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSensorCommands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          operation: Schema.Literals([
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ]).annotate({
            description:
              "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commandId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID to check the status of the command request',
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time when the command was triggered' }),
          ),
          completedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time when the command was completed' }),
          ),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              adminId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the admin' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the admin' }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Email of the admin' }),
              ),
            }).annotate({ description: 'Information about the admin who triggered the command' }),
          ),
          operation: Schema.optionalKey(
            Schema.Literals([
              'cycleDownstreamPower',
              'disableDownstreamPower',
              'enableDownstreamPower',
              'refreshData',
            ]).annotate({ description: 'Operation run on the sensor' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['completed', 'failed', 'in_progress', 'pending']).annotate({
              description: 'Status of the command request',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of errors if failed' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorCommandsCommandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, commandId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commandId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID to check the status of the command request',
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time when the command was triggered' }),
          ),
          completedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time when the command was completed' }),
          ),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              adminId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the admin' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the admin' }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Email of the admin' }),
              ),
            }).annotate({ description: 'Information about the admin who triggered the command' }),
          ),
          operation: Schema.optionalKey(
            Schema.Literals([
              'cycleDownstreamPower',
              'disableDownstreamPower',
              'enableDownstreamPower',
              'refreshData',
            ]).annotate({ description: 'Operation run on the sensor' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['completed', 'failed', 'in_progress', 'pending']).annotate({
              description: 'Status of the command request',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of errors if failed' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSensorRelationships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          livestream: Schema.optionalKey(
            Schema.Struct({
              relatedDevices: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    serial: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The serial of the related device' }),
                    ),
                    productType: Schema.optionalKey(
                      Schema.Literals(['camera', 'sensor']).annotate({
                        description: 'The product type of the related device',
                      }),
                    ),
                  }),
                ).annotate({ description: 'An array of the related devices for the role' }),
              ),
            }).annotate({
              description:
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSensorRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          livestream: Schema.optionalKey(
            Schema.Struct({
              relatedDevices: Schema.Array(
                Schema.Struct({
                  serial: Schema.String.annotate({
                    description: 'The serial of the related device',
                  }),
                }),
              ).annotate({ description: 'An array of the related devices for the role' }),
            }).annotate({
              description:
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          livestream: Schema.optionalKey(
            Schema.Struct({
              relatedDevices: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    serial: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The serial of the related device' }),
                    ),
                    productType: Schema.optionalKey(
                      Schema.Literals(['camera', 'sensor']).annotate({
                        description: 'The product type of the related device',
                      }),
                    ),
                  }),
                ).annotate({ description: 'An array of the related devices for the role' }),
              ),
            }).annotate({
              description:
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPorts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            portId: Schema.optionalKey(
              Schema.String.annotate({ description: 'The identifier of the switch port.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'The list of tags of the switch port.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'The status of the switch port.' }),
            ),
            poeEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'The PoE status of the switch port.' }),
            ),
            perpetualPoe: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                  }),
                ),
              }).annotate({ description: 'Perpetual PoE settings for the switch port.' }),
            ),
            fastPoe: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                  }),
                ),
              }).annotate({ description: 'Fast PoE settings for the switch port.' }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
                description:
                  "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              }),
            ),
            vlan: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              }),
            ),
            voiceVlan: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The voice VLAN of the switch port. Only applicable to access ports.',
              }),
            ),
            allowedVlans: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The VLANs allowed on the switch port. Only applicable to trunk ports.',
              }),
            ),
            isolationEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'The isolation status of the switch port.' }),
            ),
            rstpEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
            ),
            stpGuard: Schema.optionalKey(
              Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
                description:
                  "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
              }),
            ),
            stpPortFastTrunk: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'The state of STP PortFast Trunk on the switch port.',
              }),
            ),
            linkNegotiation: Schema.optionalKey(
              Schema.String.annotate({ description: 'The link speed for the switch port.' }),
            ),
            linkNegotiationCapabilities: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Available link speeds for the switch port.',
              }),
            ),
            portScheduleId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the port schedule. A value of null will clear the port schedule.',
              }),
            ),
            schedule: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the port schedule.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the port schedule.' }),
                ),
              }).annotate({ description: 'The port schedule data.' }),
            ),
            udld: Schema.optionalKey(
              Schema.Literals(['Alert only', 'Disabled', 'Enforce', 'N/A']).annotate({
                description:
                  'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
              }),
            ),
            accessPolicyType: Schema.optionalKey(
              Schema.Literals([
                'Custom access policy',
                'MAC allow list',
                'Open',
                'Sticky MAC allow list',
              ]).annotate({
                description:
                  "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
              }),
            ),
            accessPolicyNumber: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
              }),
            ),
            macAllowList: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
              }),
            ),
            macWhitelistLimit: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
              }),
            ),
            stickyMacAllowList: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              }),
            ),
            stickyMacAllowListLimit: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              }),
            ),
            stormControlEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'The storm control status of the switch port.',
              }),
            ),
            adaptivePolicyGroupId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
              }),
            ),
            adaptivePolicyGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the adaptive policy group.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the adaptive policy group.' }),
                ),
              }).annotate({ description: 'The adaptive policy group data of the port.' }),
            ),
            peerSgtCapable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
              }),
            ),
            flexibleStackingEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
              }),
            ),
            daiTrusted: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
              }),
            ),
            profile: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "When enabled, override this port's configuration with a port profile.",
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "When enabled, the ID of the port profile used to override the port's configuration.",
                  }),
                ),
                iname: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'When enabled, the IName of the profile.',
                  }),
                ),
              }).annotate({ description: 'Profile attributes' }),
            ),
            module: Schema.optionalKey(
              Schema.Struct({
                model: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The model of the expansion module.' }),
                ),
                serial: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The serial of the module.' }),
                ),
                slot: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The slot number of the module.',
                  }),
                ),
              }).annotate({ description: 'Expansion module' }),
            ),
            mirror: Schema.optionalKey(
              Schema.Struct({
                mode: Schema.optionalKey(
                  Schema.Literals([
                    'Destination port',
                    'Not mirroring traffic',
                    'Source port',
                  ]).annotate({
                    description:
                      "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                  }),
                ),
              }).annotate({ description: 'Port mirror' }),
            ),
            dot3az: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'The Energy Efficient Ethernet status of the switch port.',
                  }),
                ),
              }).annotate({ description: 'dot3az settings for the port' }),
            ),
            highSpeed: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the high-speed logical port is enabled.',
                  }),
                ),
              }).annotate({
                description: 'High speed port enablement settings for a high-speed logical port.',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchPortsCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          ports: Schema.Array(Schema.String).annotate({ description: 'List of switch ports' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of switch ports' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(2678400),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            portId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the port is configured to be enabled.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['Connected', 'Disabled', 'Disconnected']).annotate({
                description: 'The current connection status of the port.',
              }),
            ),
            isUplink: Schema.optionalKey(
              Schema.Boolean.annotate({ description: "Whether the port is the switch's uplink." }),
            ),
            errors: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'All errors present on the port.',
              }),
            ),
            warnings: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'All warnings present on the port.',
              }),
            ),
            speed: Schema.optionalKey(
              Schema.Literals([
                '',
                '1 Gbps',
                '10 Gbps',
                '10 Mbps',
                '100 Gbps',
                '100 Mbps',
                '2.5 Gbps',
                '20 Gbps',
                '25 Gbps',
                '40 Gbps',
                '400 Gbps',
                '5 Gbps',
                '50 Gbps',
              ]).annotate({
                description: 'The current data transfer rate which the port is operating at.',
              }),
            ),
            duplex: Schema.optionalKey(
              Schema.Literals(['', 'full', 'half']).annotate({
                description: 'The current duplex of a connected port.',
              }),
            ),
            spanningTree: Schema.optionalKey(
              Schema.Struct({
                statuses: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'The current Spanning Tree Protocol statuses of the port.',
                  }),
                ),
              }).annotate({
                description:
                  'The Spanning Tree Protocol (STP) information of the connected device.',
              }),
            ),
            poe: Schema.optionalKey(
              Schema.Struct({
                isAllocated: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the port is drawing power' }),
                ),
              }).annotate({ description: 'PoE status of the port.' }),
            ),
            usageInKb: Schema.optionalKey(
              Schema.Struct({
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The total amount of data sent and received (in kilobytes).',
                  }),
                ),
                sent: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The amount of data sent (in kilobytes).',
                  }),
                ),
                recv: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The amount of data received (in kilobytes).',
                  }),
                ),
              }).annotate({
                description:
                  'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
              }),
            ),
            cdp: Schema.optionalKey(
              Schema.Struct({
                systemName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The system name.' }),
                ),
                platform: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Identifies the hardware platform of the device.',
                  }),
                ),
                deviceId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Identifies the device name.' }),
                ),
                portId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Identifies the port from which the CDP packet was sent.',
                  }),
                ),
                nativeVlan: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
                  }),
                ),
                address: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Contains network addresses of both receiving and sending devices.',
                  }),
                ),
                managementAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: "The device's management IP." }),
                ),
                version: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Contains the device software release information.',
                  }),
                ),
                vtpManagementDomain: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
                  }),
                ),
                capabilities: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Identifies the device type, which indicates the functional capabilities of the device.',
                  }),
                ),
              }).annotate({
                description:
                  'The Cisco Discovery Protocol (CDP) information of the connected device.',
              }),
            ),
            lldp: Schema.optionalKey(
              Schema.Struct({
                systemName: Schema.optionalKey(
                  Schema.String.annotate({ description: "The device's system name." }),
                ),
                systemDescription: Schema.optionalKey(
                  Schema.String.annotate({ description: "The device's system description." }),
                ),
                chassisId: Schema.optionalKey(
                  Schema.String.annotate({ description: "The device's chassis ID." }),
                ),
                portId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Identifies the port from which the LLDP packet was sent',
                  }),
                ),
                managementVlan: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "The device's management VLAN.",
                  }),
                ),
                portVlan: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: "The port's VLAN." }),
                ),
                managementAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: "The device's management IP." }),
                ),
                portDescription: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Description of the port from which the LLDP packet was sent.',
                  }),
                ),
                systemCapabilities: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Identifies the device type, which indicates the functional capabilities of the device.',
                  }),
                ),
              }).annotate({
                description:
                  'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
              }),
            ),
            clientCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of clients connected through this port.',
              }),
            ),
            powerUsageInWh: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description:
                  'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
              }),
            ),
            trafficInKbps: Schema.optionalKey(
              Schema.Struct({
                total: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({
                    description:
                      'The average speed of the data sent and received (in kilobits-per-second).',
                  }),
                ),
                sent: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({
                    description: 'The average speed of the data sent (in kilobits-per-second).',
                  }),
                ),
                recv: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({
                    description: 'The average speed of the data received (in kilobits-per-second).',
                  }),
                ),
              }).annotate({
                description:
                  'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
              }),
            ),
            securePort: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether Secure Port is turned on for this port.',
                  }),
                ),
                active: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether Secure Port is currently active for this port.',
                  }),
                ),
                authenticationStatus: Schema.optionalKey(
                  Schema.Literals([
                    'Authentication failure',
                    'Authentication in progress',
                    'Authentication successful',
                    'Authentication timed out',
                    'Disabled',
                    'Enabled',
                  ]).annotate({ description: 'The current Secure Port status.' }),
                ),
                configOverrides: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'access',
                        'dad',
                        'routed',
                        'stack',
                        'svl',
                        'trunk',
                      ]).annotate({
                        description:
                          "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                      }),
                    ),
                    vlan: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      }),
                    ),
                    voiceVlan: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The voice VLAN of the . Only applicable to access ports.',
                      }),
                    ),
                    allowedVlans: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The VLANs allowed on the . Only applicable to trunk ports.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'The configuration overrides applied to this port when Secure Port is active.',
                  }),
                ),
              }).annotate({ description: 'The Secure Port status of the port.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsStatusesPackets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(86400),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            portId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
              }),
            ),
            packets: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  desc: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The type of packets being counted.' }),
                  ),
                  total: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total count of sent and received packets.',
                    }),
                  ),
                  sent: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total count of packets sent by the switch during the timespan.',
                    }),
                  ),
                  recv: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total count of packets received by the switch during the timespan.',
                    }),
                  ),
                  ratePerSec: Schema.optionalKey(
                    Schema.Struct({
                      total: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The rate of all packets sent and received during the timespan',
                        }),
                      ),
                      sent: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The rate of packets sent during the timespan',
                        }),
                      ),
                      recv: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The rate of packets received during the timespan',
                        }),
                      ),
                    }).annotate({ description: 'Packet rates measured in packets per second.' }),
                  ),
                }),
              ).annotate({
                description:
                  'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortsPortId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, portId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of the switch port.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of tags of the switch port.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the switch port.' }),
          ),
          poeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The PoE status of the switch port.' }),
          ),
          perpetualPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Perpetual PoE settings for the switch port.' }),
          ),
          fastPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Fast PoE settings for the switch port.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
              description:
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            }),
          ),
          voiceVlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The voice VLAN of the switch port. Only applicable to access ports.',
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The isolation status of the switch port.' }),
          ),
          rstpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Schema.optionalKey(
            Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            }),
          ),
          stpPortFastTrunk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The state of STP PortFast Trunk on the switch port.',
            }),
          ),
          linkNegotiation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link speed for the switch port.' }),
          ),
          linkNegotiationCapabilities: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Available link speeds for the switch port.',
            }),
          ),
          portScheduleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the port schedule.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the port schedule.' }),
              ),
            }).annotate({ description: 'The port schedule data.' }),
          ),
          udld: Schema.optionalKey(
            Schema.Literals(['Alert only', 'Disabled', 'Enforce', 'N/A']).annotate({
              description:
                'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Schema.optionalKey(
            Schema.Literals([
              'Custom access policy',
              'MAC allow list',
              'Open',
              'Sticky MAC allow list',
            ]).annotate({
              description:
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            }),
          ),
          accessPolicyNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            }),
          ),
          stickyMacAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The storm control status of the switch port.',
            }),
          ),
          adaptivePolicyGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          adaptivePolicyGroup: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the adaptive policy group.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the adaptive policy group.' }),
              ),
            }).annotate({ description: 'The adaptive policy group data of the port.' }),
          ),
          peerSgtCapable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          flexibleStackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
              ),
              iname: Schema.optionalKey(
                Schema.String.annotate({ description: 'When enabled, the IName of the profile.' }),
              ),
            }).annotate({ description: 'Profile attributes' }),
          ),
          module: Schema.optionalKey(
            Schema.Struct({
              model: Schema.optionalKey(
                Schema.String.annotate({ description: 'The model of the expansion module.' }),
              ),
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'The serial of the module.' }),
              ),
              slot: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The slot number of the module.',
                }),
              ),
            }).annotate({ description: 'Expansion module' }),
          ),
          mirror: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals([
                  'Destination port',
                  'Not mirroring traffic',
                  'Source port',
                ]).annotate({
                  description:
                    "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                }),
              ),
            }).annotate({ description: 'Port mirror' }),
          ),
          dot3az: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The Energy Efficient Ethernet status of the switch port.',
                }),
              ),
            }).annotate({ description: 'dot3az settings for the port' }),
          ),
          highSpeed: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the high-speed logical port is enabled.',
                }),
              ),
            }).annotate({
              description: 'High speed port enablement settings for a high-speed logical port.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchPortsPortId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          portId: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of tags of the switch port.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the switch port.' }),
          ),
          poeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The PoE status of the switch port.' }),
          ),
          perpetualPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Perpetual PoE settings for the switch port.' }),
          ),
          fastPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Fast PoE settings for the switch port.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
              description:
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            }),
          ),
          voiceVlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The voice VLAN of the switch port. Only applicable to access ports.',
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The isolation status of the switch port.' }),
          ),
          rstpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Schema.optionalKey(
            Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            }),
          ),
          stpPortFastTrunk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The state of STP PortFast Trunk on the switch port.',
            }),
          ),
          linkNegotiation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link speed for the switch port.' }),
          ),
          portScheduleId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            }),
          ),
          udld: Schema.optionalKey(
            Schema.Literals(['Alert only', 'Enforce']).annotate({
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Schema.optionalKey(
            Schema.Literals([
              'Custom access policy',
              'MAC allow list',
              'Open',
              'Sticky MAC allow list',
            ]).annotate({
              description:
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            }),
          ),
          accessPolicyNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            }),
          ),
          stickyMacAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The storm control status of the switch port.',
            }),
          ),
          adaptivePolicyGroupId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          peerSgtCapable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          flexibleStackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
              ),
              iname: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'When enabled, the IName of the profile.',
                }),
              ),
            }).annotate({ description: 'Profile attributes' }),
          ),
          dot3az: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The Energy Efficient Ethernet status of the switch port.',
                }),
              ),
            }).annotate({ description: 'dot3az settings for the port' }),
          ),
          highSpeed: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the high-speed logical port is enabled.',
                }),
              ),
            }).annotate({
              description: 'High speed port enablement settings for a high-speed logical port.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of the switch port.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of tags of the switch port.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the switch port.' }),
          ),
          poeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The PoE status of the switch port.' }),
          ),
          perpetualPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Perpetual PoE settings for the switch port.' }),
          ),
          fastPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Fast PoE settings for the switch port.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
              description:
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            }),
          ),
          voiceVlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The voice VLAN of the switch port. Only applicable to access ports.',
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The isolation status of the switch port.' }),
          ),
          rstpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Schema.optionalKey(
            Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            }),
          ),
          stpPortFastTrunk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The state of STP PortFast Trunk on the switch port.',
            }),
          ),
          linkNegotiation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link speed for the switch port.' }),
          ),
          linkNegotiationCapabilities: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Available link speeds for the switch port.',
            }),
          ),
          portScheduleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the port schedule.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the port schedule.' }),
              ),
            }).annotate({ description: 'The port schedule data.' }),
          ),
          udld: Schema.optionalKey(
            Schema.Literals(['Alert only', 'Disabled', 'Enforce', 'N/A']).annotate({
              description:
                'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Schema.optionalKey(
            Schema.Literals([
              'Custom access policy',
              'MAC allow list',
              'Open',
              'Sticky MAC allow list',
            ]).annotate({
              description:
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            }),
          ),
          accessPolicyNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            }),
          ),
          stickyMacAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The storm control status of the switch port.',
            }),
          ),
          adaptivePolicyGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          adaptivePolicyGroup: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the adaptive policy group.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the adaptive policy group.' }),
              ),
            }).annotate({ description: 'The adaptive policy group data of the port.' }),
          ),
          peerSgtCapable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          flexibleStackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
              ),
              iname: Schema.optionalKey(
                Schema.String.annotate({ description: 'When enabled, the IName of the profile.' }),
              ),
            }).annotate({ description: 'Profile attributes' }),
          ),
          module: Schema.optionalKey(
            Schema.Struct({
              model: Schema.optionalKey(
                Schema.String.annotate({ description: 'The model of the expansion module.' }),
              ),
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'The serial of the module.' }),
              ),
              slot: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The slot number of the module.',
                }),
              ),
            }).annotate({ description: 'Expansion module' }),
          ),
          mirror: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals([
                  'Destination port',
                  'Not mirroring traffic',
                  'Source port',
                ]).annotate({
                  description:
                    "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                }),
              ),
            }).annotate({ description: 'Port mirror' }),
          ),
          dot3az: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The Energy Efficient Ethernet status of the switch port.',
                }),
              ),
            }).annotate({ description: 'dot3az settings for the port' }),
          ),
          highSpeed: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the high-speed logical port is enabled.',
                }),
              ),
            }).annotate({
              description: 'High speed port enablement settings for a high-speed logical port.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']),
          ),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            interfaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'The name' })),
            mode: Schema.optionalKey(
              Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
                description: 'The mode',
              }),
            ),
            subnet: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 subnet' })),
            interfaceIp: Schema.optionalKey(
              Schema.String.annotate({ description: 'IPv4 address' }),
            ),
            mtu: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Interface MTU' }),
            ),
            serial: Schema.optionalKey(Schema.String.annotate({ description: 'Device serial' })),
            switchPortId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Switch Port ID when in Routed mode' }),
            ),
            multicastRouting: Schema.optionalKey(
              Schema.String.annotate({ description: 'Multicast routing status' }),
            ),
            vlanId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN ID' }),
            ),
            uplinkV4: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'When true, this interface is used as static IPv4 uplink',
              }),
            ),
            uplinkV6: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'When true, this interface is used as static IPv6 uplink',
              }),
            ),
            ospfSettings: Schema.optionalKey(
              Schema.Struct({
                area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
                cost: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
                ),
                isPassiveEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: "Disable sending Hello packets on this interface's IPv4 area",
                  }),
                ),
                networkType: Schema.optionalKey(
                  Schema.Literals(['broadcast', 'point-to-point']).annotate({
                    description: 'OSPF network type',
                  }),
                ),
              }).annotate({ description: 'IPv4 OSPF Settings' }),
            ),
            ospfV3: Schema.optionalKey(
              Schema.Struct({
                area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
                cost: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
                ),
                isPassiveEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: "Disable sending Hello packets on this interface's IPv6 area",
                  }),
                ),
                networkType: Schema.optionalKey(
                  Schema.Literals(['broadcast', 'point-to-point']).annotate({
                    description: 'OSPFv3 network type',
                  }),
                ),
              }).annotate({ description: 'IPv6 OSPF Settings' }),
            ),
            ipv6: Schema.optionalKey(
              Schema.Struct({
                assignmentMode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Assignment mode' }),
                ),
                address: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IPv6 address' }),
                ),
                prefix: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 subnet' })),
                gateway: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IPv6 gateway' }),
                ),
              }).annotate({ description: 'IPv6 addressing' }),
            ),
            vrf: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the VRF this interface belongs to',
                  }),
                ),
              }).annotate({
                description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
              }),
            ),
            loopback: Schema.optionalKey(
              Schema.Struct({}).annotate({ description: 'Loopback Interface settings' }),
            ),
            bidirectionalForwardingDetection: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether BFD is enabled on the L3 interface.',
                  }),
                ),
                intervalInterface: Schema.optionalKey(
                  Schema.Struct({
                    msecs: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'BFD transmit interval in milliseconds.',
                      }),
                    ),
                    minRx: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Minimum BFD receive interval in milliseconds.',
                      }),
                    ),
                    multiplier: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'BFD detection multiplier.',
                      }),
                    ),
                  }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
                ),
              }).annotate({ description: 'BFD configuration for the L3 interface.' }),
            ),
            defaultGateway: Schema.optionalKey(
              Schema.String.annotate({ description: 'IPv4 default gateway' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchRoutingInterfaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          name: Schema.String.annotate({
            description:
              'A friendly name or description for the interface or VLAN (max length 128 characters).',
          }),
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
              description:
                "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
            }),
          ),
          subnet: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            }),
          ),
          switchPortId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            }),
          ),
          interfaceIp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            }),
          ),
          mtu: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.Literals(['IGMP snooping querier', 'disabled', 'enabled']).annotate({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            }),
          ),
          vlanId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                }),
              ),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'The OSPF routing settings of the interface.' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
              ),
              prefix: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
              ),
              address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
              ),
              gateway: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                }),
              ),
            }).annotate({ description: 'The IPv6 settings of the interface.' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to.',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name' })),
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
              description: 'The mode',
            }),
          ),
          subnet: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 subnet' })),
          interfaceIp: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 address' })),
          mtu: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Interface MTU' }),
          ),
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'Device serial' })),
          switchPortId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Switch Port ID when in Routed mode' }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.String.annotate({ description: 'Multicast routing status' }),
          ),
          vlanId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN ID' }),
          ),
          uplinkV4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv4 uplink',
            }),
          ),
          uplinkV6: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv6 uplink',
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv4 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'IPv4 OSPF Settings' }),
          ),
          ospfV3: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv6 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPFv3 network type',
                }),
              ),
            }).annotate({ description: 'IPv6 OSPF Settings' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Assignment mode' }),
              ),
              address: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 address' })),
              prefix: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 subnet' })),
              gateway: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 gateway' })),
            }).annotate({ description: 'IPv6 addressing' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to',
                }),
              ),
            }).annotate({
              description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Loopback Interface settings' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({ description: 'IPv4 default gateway' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name' })),
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
              description: 'The mode',
            }),
          ),
          subnet: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 subnet' })),
          interfaceIp: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 address' })),
          mtu: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Interface MTU' }),
          ),
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'Device serial' })),
          switchPortId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Switch Port ID when in Routed mode' }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.String.annotate({ description: 'Multicast routing status' }),
          ),
          vlanId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN ID' }),
          ),
          uplinkV4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv4 uplink',
            }),
          ),
          uplinkV6: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv6 uplink',
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv4 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'IPv4 OSPF Settings' }),
          ),
          ospfV3: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv6 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPFv3 network type',
                }),
              ),
            }).annotate({ description: 'IPv6 OSPF Settings' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Assignment mode' }),
              ),
              address: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 address' })),
              prefix: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 subnet' })),
              gateway: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 gateway' })),
            }).annotate({ description: 'IPv6 addressing' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to',
                }),
              ),
            }).annotate({
              description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Loopback Interface settings' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({ description: 'IPv4 default gateway' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          interfaceId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
            }),
          ),
          subnet: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            }),
          ),
          switchPortId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            }),
          ),
          interfaceIp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            }),
          ),
          mtu: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.Literals(['IGMP snooping querier', 'disabled', 'enabled']).annotate({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            }),
          ),
          vlanId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                }),
              ),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'The OSPF routing settings of the interface.' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
              ),
              prefix: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
              ),
              address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
              ),
              gateway: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                }),
              ),
            }).annotate({ description: 'The IPv6 settings of the interface.' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to.',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name' })),
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
              description: 'The mode',
            }),
          ),
          subnet: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 subnet' })),
          interfaceIp: Schema.optionalKey(Schema.String.annotate({ description: 'IPv4 address' })),
          mtu: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Interface MTU' }),
          ),
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'Device serial' })),
          switchPortId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Switch Port ID when in Routed mode' }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.String.annotate({ description: 'Multicast routing status' }),
          ),
          vlanId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN ID' }),
          ),
          uplinkV4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv4 uplink',
            }),
          ),
          uplinkV6: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, this interface is used as static IPv6 uplink',
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv4 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'IPv4 OSPF Settings' }),
          ),
          ospfV3: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(Schema.String.annotate({ description: 'Area ID' })),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'OSPF Cost' }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Disable sending Hello packets on this interface's IPv6 area",
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPFv3 network type',
                }),
              ),
            }).annotate({ description: 'IPv6 OSPF Settings' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Assignment mode' }),
              ),
              address: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 address' })),
              prefix: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 subnet' })),
              gateway: Schema.optionalKey(Schema.String.annotate({ description: 'IPv6 gateway' })),
            }).annotate({ description: 'IPv6 addressing' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to',
                }),
              ),
            }).annotate({
              description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Loopback Interface settings' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({ description: 'IPv4 default gateway' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesSerialSwitchRoutingInterfacesInterfaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhcpMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            }),
          ),
          dhcpRelayServerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
            }),
          ),
          dhcpLeaseTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            }),
          ),
          dnsNameserversOption: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
            }),
          ),
          dnsCustomNameservers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "The DHCP name server IPs when DHCP name server option is 'custom'",
            }),
          ),
          bootOptionsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
            }),
          ),
          bootNextServer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server IP for the DHCP server running on the switch stack interface',
            }),
          ),
          bootFileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server file name for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpOptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the DHCP option' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
            }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The starting IP address of the reserved IP range',
                  }),
                ),
                end: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ending IP address of the reserved IP range',
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The comment for the reserved IP range' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
            }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the client which has fixed IP address',
                  }),
                ),
                mac: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The MAC address of the client which has fixed IP address',
                  }),
                ),
                ip: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IP address of the client which has fixed IP address assigned to it',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpDefaultRouterIps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpDomainName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The DHCP domain name for the DHCP server running on the switch stack interface',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          interfaceId: Schema.String,
          dhcpMode: Schema.optionalKey(
            Schema.Literals(['dhcpDisabled', 'dhcpRelay', 'dhcpServer']).annotate({
              description:
                "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            }),
          ),
          dhcpRelayServerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
            }),
          ),
          dhcpLeaseTime: Schema.optionalKey(
            Schema.Literals([
              '1 day',
              '1 hour',
              '1 week',
              '12 hours',
              '30 minutes',
              '4 hours',
            ]).annotate({
              description:
                "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            }),
          ),
          dnsNameserversOption: Schema.optionalKey(
            Schema.Literals(['custom', 'googlePublicDns', 'openDns']).annotate({
              description:
                "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
            }),
          ),
          dnsCustomNameservers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The DHCP name server IPs when DHCP name server option is\n        'custom'",
            }),
          ),
          bootOptionsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
            }),
          ),
          bootNextServer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server IP for the DHCP server running on the switch interface',
            }),
          ),
          bootFileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server filename for the DHCP server running on the switch interface',
            }),
          ),
          dhcpOptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.String.annotate({
                  description:
                    'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                }),
                type: Schema.Literals(['hex', 'integer', 'ip', 'text']).annotate({
                  description:
                    "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                }),
                value: Schema.String.annotate({ description: 'The value of the DHCP option' }),
              }),
            ).annotate({
              description:
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
            }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.String.annotate({
                  description: 'The starting IP address of the reserved IP range',
                }),
                end: Schema.String.annotate({
                  description: 'The ending IP address of the reserved IP range',
                }),
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The comment for the reserved IP range' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
            }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'The name of the client which has fixed IP address',
                }),
                mac: Schema.String.annotate({
                  description: 'The MAC address of the client which has fixed IP address',
                }),
                ip: Schema.String.annotate({
                  description:
                    'The IP address of the client which has fixed IP address assigned to it',
                }),
              }),
            ).annotate({
              description:
                'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
            }),
          ),
          dhcpDefaultRouterIps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch interface',
            }),
          ),
          dhcpDomainName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The DHCP domain name for the DHCP server running on the switch interface',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhcpMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            }),
          ),
          dhcpRelayServerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
            }),
          ),
          dhcpLeaseTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            }),
          ),
          dnsNameserversOption: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
            }),
          ),
          dnsCustomNameservers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "The DHCP name server IPs when DHCP name server option is 'custom'",
            }),
          ),
          bootOptionsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
            }),
          ),
          bootNextServer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server IP for the DHCP server running on the switch stack interface',
            }),
          ),
          bootFileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server file name for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpOptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the DHCP option' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
            }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The starting IP address of the reserved IP range',
                  }),
                ),
                end: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ending IP address of the reserved IP range',
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The comment for the reserved IP range' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
            }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the client which has fixed IP address',
                  }),
                ),
                mac: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The MAC address of the client which has fixed IP address',
                  }),
                ),
                ip: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IP address of the client which has fixed IP address assigned to it',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpDefaultRouterIps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch stack interface',
            }),
          ),
          dhcpDomainName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The DHCP domain name for the DHCP server running on the switch stack interface',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingStaticRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            staticRouteId: Schema.String.annotate({
              description: 'The identifier of a layer 3 static route',
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name or description of the layer 3 static route',
              }),
            ),
            subnet: Schema.String.annotate({
              description:
                'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
            }),
            nextHopIp: Schema.String.annotate({
              description:
                'The IP address of the router to which traffic for this destination network should be sent',
            }),
            managementNextHop: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional fallback next-hop IP address for management traffic',
              }),
            ),
            vrf: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the VRF this static route belongs to',
                  }),
                ),
                leakRouteToDefaultVrf: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether or not next-hop IP is reachable via default VRF',
                  }),
                ),
              }).annotate({
                description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
              }),
            ),
            advertiseViaOspfEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Option to advertise static routes via OSPF',
              }),
            ),
            preferOverOspfRoutesEnabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Option to prefer static routes over OSPF routes',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialSwitchRoutingStaticRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Schema.String.annotate({
            description:
              'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Schema.String.annotate({
            description:
              'IP address of the next hop device to which the device sends its traffic for the subnet',
          }),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static route over OSPF routes',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staticRouteId: Schema.String.annotate({
            description: 'The identifier of a layer 3 static route',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name or description of the layer 3 static route',
            }),
          ),
          subnet: Schema.String.annotate({
            description:
              'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Schema.String.annotate({
            description:
              'The IP address of the router to which traffic for this destination network should be sent',
          }),
          managementNextHop: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional fallback next-hop IP address for management traffic',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
            }),
          ),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static routes via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static routes over OSPF routes',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, staticRouteId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staticRouteId: Schema.String.annotate({
            description: 'The identifier of a layer 3 static route',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name or description of the layer 3 static route',
            }),
          ),
          subnet: Schema.String.annotate({
            description:
              'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Schema.String.annotate({
            description:
              'The IP address of the router to which traffic for this destination network should be sent',
          }),
          managementNextHop: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional fallback next-hop IP address for management traffic',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
            }),
          ),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static routes via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static routes over OSPF routes',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          staticRouteId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            }),
          ),
          nextHopIp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the next hop device to which the device sends its traffic for the subnet',
            }),
          ),
          managementNextHop: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional fallback IP address for management traffic',
            }),
          ),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static route over OSPF routes',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staticRouteId: Schema.String.annotate({
            description: 'The identifier of a layer 3 static route',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name or description of the layer 3 static route',
            }),
          ),
          subnet: Schema.String.annotate({
            description:
              'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Schema.String.annotate({
            description:
              'The IP address of the router to which traffic for this destination network should be sent',
          }),
          managementNextHop: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional fallback next-hop IP address for management traffic',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
            }),
          ),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static routes via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static routes over OSPF routes',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesSerialSwitchRoutingStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, staticRouteId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchWarmSpare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable warm spare for a switch' }),
          ),
          primarySerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the primary switch' }),
          ),
          spareSerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the warm spare switch' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialSwitchWarmSpare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          enabled: Schema.Boolean.annotate({
            description: 'Enable or disable warm spare for a switch',
          }),
          spareSerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the warm spare switch' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable warm spare for a switch' }),
          ),
          primarySerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the primary switch' }),
          ),
          spareSerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the warm spare switch' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessAlternateManagementInterfaceIpv6: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          addresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                protocol: Schema.optionalKey(
                  Schema.Literals(['ipv4', 'ipv6']).annotate({
                    description: 'The IP protocol used for the address',
                  }),
                ),
                assignmentMode: Schema.optionalKey(
                  Schema.Literals(['dynamic', 'static']).annotate({
                    description: 'The type of address assignment. Either static or dynamic.',
                  }),
                ),
                address: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The IP address configured for the alternate management interface',
                  }),
                ),
                gateway: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The gateway address configured for the alternate managment interface',
                  }),
                ),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                  }),
                ),
                nameservers: Schema.optionalKey(
                  Schema.Struct({
                    addresses: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                      }),
                    ),
                  }).annotate({ description: 'The DNS servers settings for this address.' }),
                ),
              }),
            ).annotate({ description: 'configured alternate management interface addresses' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                protocol: Schema.optionalKey(
                  Schema.Literals(['ipv4', 'ipv6']).annotate({
                    description: 'The IP protocol used for the address',
                  }),
                ),
                assignmentMode: Schema.optionalKey(
                  Schema.Literals(['dynamic', 'static']).annotate({
                    description: 'The type of address assignment. Either static or dynamic.',
                  }),
                ),
                address: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The IP address configured for the alternate management interface',
                  }),
                ),
                gateway: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The gateway address configured for the alternate managment interface',
                  }),
                ),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                  }),
                ),
                nameservers: Schema.optionalKey(
                  Schema.Struct({
                    addresses: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                      }),
                    ),
                  }).annotate({ description: 'The DNS servers settings for this address.' }),
                ),
              }),
            ).annotate({ description: 'configured alternate management interface addresses' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessBluetoothSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
            }),
          ),
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessBluetoothSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
            }),
          ),
          major: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
            }),
          ),
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(604800),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5', '6'])),
          ssid: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
          ),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial number for the device' }),
          ),
          connectionStats: Schema.optionalKey(
            Schema.Struct({
              assoc: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of failed association attempts',
                }),
              ),
              auth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of failed authentication attempts',
                }),
              ),
              dhcp: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of failed DHCP attempts',
                }),
              ),
              dns: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of failed DNS attempts',
                }),
              ),
              success: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of successful connection attempts',
                }),
              ),
            }).annotate({ description: 'The connection stats of the device' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessElectronicShelfLabel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apEslId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'An identifier for the device used by the ESL system',
            }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial number of the device' }),
          ),
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Turn ESL features on and off for this device',
            }),
          ),
          networkId: Schema.optionalKey(
            Schema.String.annotate({ description: "The identifier for the device's network" }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hostname of the ESL management service' }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({ description: 'The service providing ESL functionality' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessElectronicShelfLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Turn ESL features on and off for this device',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apEslId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'An identifier for the device used by the ESL system',
            }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial number of the device' }),
          ),
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Turn ESL features on and off for this device',
            }),
          ),
          networkId: Schema.optionalKey(
            Schema.String.annotate({ description: "The identifier for the device's network" }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hostname of the ESL management service' }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({ description: 'The service providing ESL functionality' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isLessThanOrEqualTo(604800),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5', '6'])),
          ssid: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
          ),
          apTag: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial number for the device' }),
          ),
          latencyStats: Schema.optionalKey(
            Schema.Struct({
              backgroundTraffic: Schema.optionalKey(
                Schema.Struct({
                  rawDistribution: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    }),
                  ),
                  avg: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency in milliseconds' }),
                  ),
                }).annotate({ description: 'Background traffic latency stats' }),
              ),
              bestEffortTraffic: Schema.optionalKey(
                Schema.Struct({
                  rawDistribution: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    }),
                  ),
                  avg: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency in milliseconds' }),
                  ),
                }).annotate({ description: 'Best effort traffic latency stats' }),
              ),
              videoTraffic: Schema.optionalKey(
                Schema.Struct({
                  rawDistribution: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    }),
                  ),
                  avg: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency in milliseconds' }),
                  ),
                }).annotate({ description: 'Video traffic latency stats' }),
              ),
              voiceTraffic: Schema.optionalKey(
                Schema.Struct({
                  rawDistribution: Schema.optionalKey(
                    Schema.Unknown.annotate({
                      description:
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                    }),
                  ),
                  avg: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ description: 'Average latency in milliseconds' }),
                  ),
                }).annotate({ description: 'Voice traffic latency stats' }),
              ),
            }).annotate({ description: 'Latency stats for the device' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessRadioOverrides: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          network: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The network identifier' }),
              ),
            }).annotate({ description: "The device's network" }),
          ),
          rfProfile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
            }).annotate({ description: "The device's RF profile" }),
          ),
          radios: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Radio enabled' }),
                ),
                index: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Radio identifier for the device' }),
                ),
                band: Schema.optionalKey(
                  Schema.Literals(['2.4', '5', '6']).annotate({
                    description: "Radio band: one of '2.4', '5' or '6'",
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Radio channel: Valid channels depend on the radio band.',
                  }),
                ),
                channelWidth: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Radio channel width: Valid widths depend on the radio band.',
                  }),
                ),
                targetPower: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Radio target power: Valid target power depends on the radio band.',
                  }),
                ),
              }),
            ).annotate({ description: 'Individual radios on the device' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessRadioOverrides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          rfProfile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                }),
              ),
            }).annotate({
              description:
                "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
            }),
          ),
          radios: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Enable radio. Setting to false will set tx power to -1.',
                  }),
                ),
                index: Schema.String.annotate({ description: 'Indicates which radio to override' }),
                channel: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Sets a radio override channel. Can be null to use auto channel.',
                  }),
                ),
                targetPower: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Set a radio override target power (dBm). Can be null to use auto power range.',
                  }),
                ),
                channelWidth: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Set a radio override channel width. Can be null to use auto channel width.',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          network: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The network identifier' }),
              ),
            }).annotate({ description: "The device's network" }),
          ),
          rfProfile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
            }).annotate({ description: "The device's RF profile" }),
          ),
          radios: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Radio enabled' }),
                ),
                index: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Radio identifier for the device' }),
                ),
                band: Schema.optionalKey(
                  Schema.Literals(['2.4', '5', '6']).annotate({
                    description: "Radio band: one of '2.4', '5' or '6'",
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Radio channel: Valid channels depend on the radio band.',
                  }),
                ),
                channelWidth: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Radio channel width: Valid widths depend on the radio band.',
                  }),
                ),
                targetPower: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Radio target power: Valid target power depends on the radio band.',
                  }),
                ),
              }),
            ).annotate({ description: 'Individual radios on the device' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessRadioSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          rfProfileId: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]).annotate({
                  description: 'Manual channel for 2.4 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 2.4 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                ]).annotate({ description: 'Manual channel for 5 GHz' }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.Literals([0, 20, 40, 80, 160]).annotate({
                  description: 'Manual channel width for 5 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 5 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialWirelessRadioSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          rfProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            }),
          ),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ).annotate({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz.' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ]),
                ).annotate({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.NullOr(Schema.Literals([0, 20, 40, 80, 160])).annotate({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'The device serial' })),
          rfProfileId: Schema.optionalKey(Schema.String.annotate({ description: 'RF Profile ID' })),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]).annotate({
                  description: 'Manual channel for 2.4 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 2.4 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.Literals([
                  36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                  140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                ]).annotate({ description: 'Manual channel for 5 GHz' }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.Literals([0, 20, 40, 80, 160]).annotate({
                  description: 'Manual channel width for 5 GHz',
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Manual target power for 5 GHz',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicServiceSets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ssidName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of wireless network' }),
                ),
                ssidNumber: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unique identifier of wireless network',
                  }),
                ),
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Status of wireless network' }),
                ),
                band: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Frequency range used by wireless network',
                  }),
                ),
                bssid: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier of wireless access point',
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Frequency channel used by wireless network',
                  }),
                ),
                channelWidth: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Width of frequency channel used by wireless network',
                  }),
                ),
                power: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Strength of wireless signal' }),
                ),
                visible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the SSID is advertised or hidden',
                  }),
                ),
                broadcasting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the SSID is broadcasting based on an availability schedule',
                  }),
                ),
              }),
            ).annotate({ description: 'SSID status list' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesSerialWirelessZigbeeEnrollments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrollmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your enrollment' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Url to check the status of your enrollment' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Enrollment parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the enrollment' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialWirelessZigbeeEnrollmentsEnrollmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, enrollmentId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrollmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id to check the status of your enrollment' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Url to check the status of your enrollment' }),
          ),
          request: Schema.optionalKey(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device serial number' }),
              ),
            }).annotate({ description: 'Enrollment parameters' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the enrollment' }),
          ),
          enrollmentStartedAt: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enrollment started at' }),
          ),
          doorLocks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                doorLockId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The Door Lock ID' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The Door lock name' }),
                ),
                shortId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The Door lock short ID' }),
                ),
                lqi: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The Door lock L quality index' }),
                ),
                rssi: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The Door lock received signal strength indicator',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['offline', 'online']).annotate({
                    description: 'The Door lock status, either online or offline.',
                  }),
                ),
                eui64: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The Door lock unique identifier per network',
                  }),
                ),
                enrolledAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time the door lock was enrolled' }),
                ),
                lastSeenAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time the door lock last send any messages' }),
                ),
                network: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Network ID' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Network name' }),
                    ),
                  }).annotate({ description: 'Network this door lock is connected to' }),
                ),
                gateway: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'MR Device Name' }),
                    ),
                    serial: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Gateway serial' }),
                    ),
                  }).annotate({ description: 'Gateway this door lock is connected to' }),
                ),
              }),
            ).annotate({ description: 'Door locks' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
