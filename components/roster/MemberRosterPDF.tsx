import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
  Svg,
  Path,
} from "@react-pdf/renderer";
import {
  ROSTER_CARDS_PER_PAGE,
  ROSTER_CORE_VALUES,
  chunkMembers,
  emptyRosterLeadership,
  rosterTermLabel,
  type RosterMember,
  type RosterPayload,
} from "@/lib/member-roster";
import { NetworkingNodes } from "@/components/roster/NetworkingNodes";
import {
  RosterLeadershipPages,
  RosterCrorepathiPage,
  RosterLvhTeamPage,
  ROSTER_LEADERSHIP_PAGE_COUNT,
  ROSTER_CROREPATHI_PAGE_COUNT,
  ROSTER_LVH_PAGE_COUNT,
} from "@/components/roster/RosterLeadershipPages";

const RED = "#C8102E";
const RED_SOFT = "#FECACA";
const RED_BORDER = "#F5B5BE";
const INK = "#1A1A1A";
const SLATE = "#374151";
const MUTED = "#6B7280";
const RULE = "#F3D4D8";
const GREY = "#94A3B8";
const DIVIDER = "#FCE7EA";

const s = StyleSheet.create({
  page: {
    backgroundColor: "#FFFFFF",
    paddingTop: 28,
    paddingHorizontal: 26,
    paddingBottom: 56,
    fontFamily: "Helvetica",
  },
  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: RED,
  },
  headerLeft: {
    flexDirection: "column",
  },
  headerBrandRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
  },
  headerBrandMuted: {
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    letterSpacing: 1.4,
  },
  headerBrandAccent: {
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    color: RED,
    letterSpacing: 1.4,
  },
  headerSub: {
    marginTop: 3,
    fontSize: 8,
    color: MUTED,
    letterSpacing: 1.1,
  },
  headerLogo: {
    width: 88,
    height: 36,
    objectFit: "contain",
  },
  stack: {
    flexDirection: "column",
    gap: 8,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
    marginBottom: 2,
  },
  groupHeaderTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: RED,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  groupHeaderRule: {
    flex: 1,
    height: 1,
    backgroundColor: RED_SOFT,
  },

  /* ── Three-column card ── */
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.25,
    borderColor: RED_BORDER,
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 12,
    flexDirection: "row",
    minHeight: 132,
  },
  colPerson: {
    width: "30%",
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: DIVIDER,
    alignItems: "center",
  },
  photoFrame: {
    width: 88,
    height: 88,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#F3F4F6",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#000000",
  },
  photo: {
    width: 88,
    height: 88,
    objectFit: "cover",
  },
  photoFallback: {
    width: 88,
    height: 88,
    backgroundColor: RED,
    alignItems: "center",
    justifyContent: "center",
  },
  photoInitial: {
    color: "#FFFFFF",
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
  },
  memberName: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: RED,
    textTransform: "uppercase",
    textAlign: "center",
    lineHeight: 1.2,
    marginBottom: 3,
  },
  category: {
    fontSize: 7.5,
    color: INK,
    textAlign: "center",
    lineHeight: 1.25,
  },
  colContact: {
    width: "36%",
    paddingHorizontal: 11,
    borderRightWidth: 1,
    borderRightColor: DIVIDER,
    justifyContent: "center",
  },
  company: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: RED,
    textTransform: "uppercase",
    marginBottom: 6,
    lineHeight: 1.2,
  },
  detailText: {
    fontSize: 8,
    color: SLATE,
    marginBottom: 3,
    lineHeight: 1.3,
  },
  detailMuted: {
    fontSize: 7.5,
    color: MUTED,
    marginBottom: 3,
  },
  crorepathiRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  crorepathiPin: {
    width: 11,
    height: 11,
    objectFit: "contain",
  },
  crorepathiText: {
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    color: INK,
  },
  colNotes: {
    width: "34%",
    paddingLeft: 11,
    justifyContent: "flex-start",
  },
  notesTitle: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: RED,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  notesSectionLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: MUTED,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 2,
    marginTop: 4,
  },
  ruleLine: {
    borderBottomWidth: 1,
    borderBottomColor: RULE,
    height: 11,
    marginBottom: 1,
  },

  /* ── Footer ── */
  pageFooter: {
    position: "absolute",
    left: 26,
    right: 26,
    bottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderTopWidth: 1,
    borderTopColor: RED_SOFT,
    paddingTop: 8,
  },
  coreValueBlock: {
    flex: 1,
    paddingRight: 16,
  },
  coreValueLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: MUTED,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  coreValueTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: RED,
    marginBottom: 2,
  },
  coreValueLine: {
    fontSize: 8,
    color: SLATE,
    maxWidth: 340,
  },
  footerRight: {
    alignItems: "flex-end",
  },
  footerDate: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: INK,
    letterSpacing: 1.1,
  },
  footerPage: {
    marginTop: 3,
    fontSize: 8,
    color: MUTED,
  },

  /* ── Cover (roster sheet style) ── */
  cover: {
    backgroundColor: "#FFFFFF",
    padding: 0,
    fontFamily: "Helvetica",
  },
  coverTop: {
    height: "52%",
    paddingTop: 42,
    paddingHorizontal: 40,
    paddingBottom: 24,
    position: "relative",
  },
  coverTopLogo: {
    width: 168,
    height: 70,
    objectFit: "contain",
  },
  coverArtWrap: {
    position: "absolute",
    top: 70,
    right: 28,
  },
  coverBottom: {
    height: "48%",
    backgroundColor: RED,
    position: "relative",
    overflow: "hidden",
  },
  coverDiagonal: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  coverBottomInner: {
    flex: 1,
    flexDirection: "row",
    paddingTop: 48,
    paddingHorizontal: 40,
    paddingBottom: 36,
    justifyContent: "space-between",
  },
  coverLeftCopy: {
    flex: 1,
    justifyContent: "center",
    paddingRight: 20,
    maxWidth: 320,
  },
  coverRosterTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.2,
    marginBottom: 18,
  },
  coverCity: {
    color: "#FFFFFF",
    fontSize: 34,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.4,
    marginBottom: 2,
  },
  coverRegion: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.8,
    marginBottom: 16,
  },
  coverTerm: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.6,
  },
  coverRightBrand: {
    width: 150,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    paddingBottom: 8,
  },
  coverBni: {
    color: "#FFFFFF",
    fontSize: 48,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 2,
    lineHeight: 1,
  },
  coverMiracles: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 3.2,
    marginTop: 4,
  },
  sparkleWrap: {
    marginBottom: 6,
  },

  /* ── Thank you (white) ── */
  thanks: {
    backgroundColor: "#FFFFFF",
    padding: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  thanksArtWrap: {
    position: "absolute",
    top: 48,
    right: 28,
    opacity: 0.85,
  },
  thanksGlobe: {
    width: 200,
    height: 200,
    objectFit: "contain",
  },
  thanksRule: {
    width: 56,
    height: 3,
    backgroundColor: RED,
    marginBottom: 28,
  },
  thanksLogo: {
    width: 148,
    height: 60,
    objectFit: "contain",
    marginBottom: 28,
  },
  thanksTitle: {
    fontSize: 34,
    fontFamily: "Helvetica-Bold",
    color: INK,
    marginBottom: 12,
  },
  thanksBody: {
    fontSize: 12,
    color: SLATE,
    textAlign: "center",
    lineHeight: 1.55,
    maxWidth: 360,
    marginBottom: 18,
  },
  thanksMeta: {
    fontSize: 10,
    color: MUTED,
    textAlign: "center",
  },
  thanksDomain: {
    marginTop: 18,
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: RED,
  },
  thanksFooter: {
    position: "absolute",
    left: 28,
    right: 28,
    bottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: RED_SOFT,
    paddingTop: 10,
  },
  thanksFooterText: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: RED,
  },
  thanksFooterDate: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: INK,
    letterSpacing: 1.2,
  },
});

function formatPhone(phone: string | null | undefined): string | null {
  if (!phone?.trim()) return null;
  const raw = phone.trim();
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (raw.startsWith("+")) return raw;
  return raw;
}

function Sparkle({ size = 12 }: { size?: number }) {
  const mid = size / 2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Path
        d={`M${mid} 0 L${mid + size * 0.12} ${mid - size * 0.12} L${size} ${mid} L${mid + size * 0.12} ${mid + size * 0.12} L${mid} ${size} L${mid - size * 0.12} ${mid + size * 0.12} L0 ${mid} L${mid - size * 0.12} ${mid - size * 0.12} Z`}
        fill="#FFFFFF"
      />
    </Svg>
  );
}

function RuledBlock({ lines = 3 }: { lines?: number }) {
  return (
    <View>
      {Array.from({ length: lines }).map((_, i) => (
        <View key={i} style={s.ruleLine} />
      ))}
    </View>
  );
}

function MemberCard({
  member,
  crorepathiPin,
}: {
  member: RosterMember;
  crorepathiPin: string;
}) {
  const phone = formatPhone(member.phone);

  return (
    <View style={s.card} wrap={false}>
      {/* Col 1 — person */}
      <View style={s.colPerson}>
        <View style={s.photoFrame}>
          {member.photoDataUrl ? (
            <Image src={member.photoDataUrl} style={s.photo} />
          ) : (
            <View style={s.photoFallback}>
              <Text style={s.photoInitial}>{member.initial}</Text>
            </View>
          )}
        </View>
        <Text style={s.memberName}>{member.name}</Text>
        <Text style={s.category}>{member.category}</Text>
      </View>

      {/* Col 2 — contact */}
      <View style={s.colContact}>
        <Text style={s.company}>{member.businessName}</Text>
        {member.location?.trim() ? (
          <Text style={s.detailText}>{member.location.trim()}</Text>
        ) : null}
        {member.email?.trim() ? (
          <Text style={s.detailText}>{member.email.trim()}</Text>
        ) : null}
        {phone ? <Text style={s.detailText}>{phone}</Text> : null}
        {member.website?.trim() ? (
          <Text style={s.detailMuted}>{member.website.trim()}</Text>
        ) : null}
        {member.crorepathiGiver ? (
          <View style={s.crorepathiRow}>
            <Image src={crorepathiPin} style={s.crorepathiPin} />
            <Text style={s.crorepathiText}>Crorepathi Club Member</Text>
          </View>
        ) : null}
      </View>

      {/* Col 3 — Gives & Ask notes */}
      <View style={s.colNotes}>
        <Text style={s.notesTitle}>Gives & Ask</Text>
        <Text style={s.notesSectionLabel}>Give</Text>
        <RuledBlock lines={3} />
        <Text style={s.notesSectionLabel}>Ask</Text>
        <RuledBlock lines={3} />
      </View>
    </View>
  );
}

export function MemberRosterPDF({
  payload,
  logoBase64,
  crorepathiPinBase64,
  globeBase64,
}: {
  payload: RosterPayload;
  logoBase64: string;
  crorepathiPinBase64: string;
  globeBase64: string;
}) {
  const memberPages = chunkMembers(payload.members, ROSTER_CARDS_PER_PAGE);
  const leadership = payload.leadership ?? emptyRosterLeadership();
  const now = new Date();
  const year = now.getFullYear();
  const monthYear = now
    .toLocaleDateString("en-IN", { month: "long", year: "numeric" })
    .toUpperCase();
  const crorepathiMembers = payload.members
    .filter((m) => m.crorepathiGiver)
    .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

  // Cover + leadership + member grids + Crorepathi + LVH + thank you
  const totalPages =
    1 +
    ROSTER_LEADERSHIP_PAGE_COUNT +
    memberPages.length +
    ROSTER_CROREPATHI_PAGE_COUNT +
    ROSTER_LVH_PAGE_COUNT +
    1;
  const memberStartPage = 1 + ROSTER_LEADERSHIP_PAGE_COUNT + 1;
  const crorepathiPageNumber = memberStartPage + memberPages.length;
  const lvhPageNumber = crorepathiPageNumber + 1;

  return (
    <Document
      title={`${payload.chapterName} Member Roster ${year}`}
      author={payload.chapterName}
      subject="Member Roster"
      creator={payload.chapterName}
    >
      <Page size="A4" style={s.cover}>
        {/* Top — logo + networking nodes (no photo) */}
        <View style={s.coverTop}>
          <Image src={logoBase64} style={s.coverTopLogo} />
          <View style={s.coverArtWrap}>
            <NetworkingNodes size={240} />
          </View>
        </View>

        {/* Bottom — red roster sheet panel */}
        <View style={s.coverBottom}>
          <View style={s.coverDiagonal}>
            <Svg width="595" height="404" viewBox="0 0 595 404">
              {/* Thick white diagonal slash */}
              <Path d="M-20 320 L420 -20 L460 -20 L20 360 Z" fill="#FFFFFF" />
            </Svg>
          </View>
          <View style={s.coverBottomInner}>
            <View style={s.coverLeftCopy}>
              <View style={s.sparkleWrap}>
                <Sparkle size={14} />
              </View>
              <Text style={s.coverRosterTitle}>ROSTER SHEET</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Text style={s.coverCity}>CHENNAI</Text>
                <Sparkle size={12} />
              </View>
              <Text style={s.coverRegion}>NORTH REGION</Text>
              <Text style={s.coverTerm}>{rosterTermLabel(now)}</Text>
            </View>
            <View style={s.coverRightBrand}>
              <Sparkle size={12} />
              <Text style={s.coverBni}>BNI</Text>
              <Text style={s.coverMiracles}>MIRACLES</Text>
            </View>
          </View>
        </View>
      </Page>

      <RosterLeadershipPages
        leadership={leadership}
        startPage={2}
        totalPages={totalPages}
      />

      {memberPages.map((pageMembers, index) => {
        const core = ROSTER_CORE_VALUES[index % ROSTER_CORE_VALUES.length];
        const pageNumber = memberStartPage + index;
        return (
          <Page key={`roster-${index}`} size="A4" style={s.page}>
            <View style={s.pageHeader}>
              <View style={s.headerLeft}>
                <View style={s.headerBrandRow}>
                  <Text style={s.headerBrandMuted}>MIRACLE</Text>
                  <Text style={s.headerBrandAccent}>MEMBERS</Text>
                </View>
                <Text style={s.headerSub}>MEMBER ROSTER · {year}</Text>
              </View>
              <Image src={logoBase64} style={s.headerLogo} />
            </View>

            <View style={s.stack}>
              {pageMembers.map((member, memberIndex) => {
                const absoluteIndex = index * ROSTER_CARDS_PER_PAGE + memberIndex;
                const absolutePrev =
                  absoluteIndex > 0 ? payload.members[absoluteIndex - 1] : null;
                const showGroupHeader =
                  !absolutePrev || absolutePrev.categoryGroup !== member.categoryGroup;

                return (
                  <View key={member.id}>
                    {showGroupHeader ? (
                      <View style={s.groupHeader}>
                        <Text style={s.groupHeaderTitle}>{member.categoryGroup}</Text>
                        <View style={s.groupHeaderRule} />
                      </View>
                    ) : null}
                    <MemberCard
                      member={member}
                      crorepathiPin={crorepathiPinBase64}
                    />
                  </View>
                );
              })}
            </View>

            <View style={s.pageFooter} fixed>
              <View style={s.coreValueBlock}>
                <Text style={s.coreValueLabel}>Core Value</Text>
                <Text style={s.coreValueTitle}>{core.title}</Text>
                <Text style={s.coreValueLine}>{core.line}</Text>
              </View>
              <View style={s.footerRight}>
                <Text style={s.footerDate}>{monthYear}</Text>
                <Text style={s.footerPage}>
                  {String(pageNumber).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
                </Text>
              </View>
            </View>
          </Page>
        );
      })}

      <RosterCrorepathiPage
        members={crorepathiMembers}
        pinBase64={crorepathiPinBase64}
        pageNumber={crorepathiPageNumber}
        totalPages={totalPages}
      />

      <RosterLvhTeamPage
        leaders={leadership.lvhTeam}
        pageNumber={lvhPageNumber}
        totalPages={totalPages}
      />

      <Page size="A4" style={s.thanks}>
        <View style={s.thanksArtWrap}>
          <Image src={globeBase64} style={s.thanksGlobe} />
        </View>
        <View style={s.thanksRule} />
        <Image src={logoBase64} style={s.thanksLogo} />
        <Text style={s.thanksTitle}>Thank You</Text>
        <Text style={s.thanksBody}>
          Thank you for connecting with {payload.chapterName}. We look forward to growing
          together through trusted referrals, meaningful relationships, and shared success.
        </Text>
        <Text style={s.thanksMeta}>{payload.tagline}</Text>
        <Text style={s.thanksDomain}>{payload.siteDomain}</Text>
        <View style={s.thanksFooter} fixed>
          <Text style={s.thanksFooterText}>Givers Gain</Text>
          <Text style={s.thanksFooterDate}>{monthYear}</Text>
        </View>
      </Page>
    </Document>
  );
}
