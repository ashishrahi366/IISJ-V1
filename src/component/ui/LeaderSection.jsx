
import {
  Container,
  Grid,
  Image,
  Text,
  Title,
  Paper,
  Group,
  ThemeIcon,
  Stack,
  Card,
  Box,
  Badge,
  SimpleGrid,
  Overlay,
} from "@mantine/core";

import { motion } from "framer-motion";

import { FaQuoteRight, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { leaderSectionLeadersData } from "../../constants/comon";
import leaderImg from "../../assets/home/LeaderImg.jpg";

import { theme } from "../../theme";

function LeaderSection() {
  return (
    <Box
      py={{ base: 55, sm: 75, md: 100 }}
      style={{
        background:
          "linear-gradient(135deg, #f8fafc 0%, #ffffff 45%, #fff7ed 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND BLUR */}
      <Box
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(249,115,22,0.12)",
          filter: "blur(120px)",
          top: -120,
          right: -100,
          pointerEvents: "none",
        }}
      />

      <Container
        size="xl"
        px={{ base: 16, sm: 24, md: 30 }}
        style={{ position: "relative", zIndex: 2 }}
      >
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(35px, 6vw, 70px)",
          }}
        >
          <Badge color="orange" variant="light" radius="xl" size="lg" mb={18}>
            Leadership Team
          </Badge>

          <Title
            order={2}
            fw={900}
            style={{
              fontSize: "clamp(28px, 5vw, 58px)",
              lineHeight: 1.15,
            }}
          >
            Visionaries Driving
            <span style={{ color: theme.colors.orange[6] }}>
              {" "}
              Social Change
            </span>
          </Title>

          <Text
            c="dimmed"
            mt="lg"
            size={{ base: "sm", sm: "md", md: "lg" }}
            maw={760}
            mx="auto"
            lh={1.9}
            px={{ base: 5, sm: 10 }}
          >
            Our leadership team combines lived experience, grassroots activism,
            education, and community engagement to create sustainable social
            impact across underserved communities.
          </Text>
        </motion.div>

        {/* FEATURED LEADER */}
        <Grid
          gutter={{ base: 25, sm: 35, md: 50 }}
          align="center"
          mb={{ base: 55, md: 90 }}
        >
          {/* LEFT IMAGE */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Box
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 24,
                  background: "#f1f5f9",
                  width: "100%",
                }}
              >
                {/* FULL IMAGE - NO CROPPING */}
                <Image
                  src={leaderImg}
                  alt="Dr. Vimal Kumar"
                  w="100%"
                  fit="contain"
                  radius={24}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "650px",
                    objectFit: "contain",
                    objectPosition: "center",
                    display: "block",
                  }}
                />

                {/* BOTTOM GRADIENT */}
                <Overlay
                  gradient="linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.82) 100%)"
                  opacity={1}
                  radius={24}
                  style={{ pointerEvents: "none" }}
                />

                {/* TEXT OVER IMAGE */}
                <Box
                  p={{ base: "md", sm: "xl" }}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 2,
                    color: "white",
                  }}
                >
                  <Badge color="orange" variant="filled" radius="xl" mb={10}>
                    Founder
                  </Badge>

                  <Title
                    order={2}
                    fw={900}
                    style={{
                      fontSize: "clamp(21px, 3vw, 34px)",
                      lineHeight: 1.2,
                    }}
                  >
                    Dr. Vimal Kumar
                  </Title>

                  <Text mt={5} c="rgba(255,255,255,0.9)" size="sm">
                    CEO & Founder
                  </Text>
                </Box>
              </Box>
            </motion.div>
          </Grid.Col>

          {/* RIGHT CONTENT */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Paper
                radius={{ base: 22, md: 34 }}
                p={{ base: "lg", sm: "xl", md: 45 }}
                shadow="xl"
                style={{
                  background: "rgba(255,255,255,0.88)",
                  backdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,0.6)",
                }}
              >
                <Stack gap={{ base: "lg", md: "xl" }}>
                  <ThemeIcon
                    size={{ base: 55, md: 70 }}
                    radius="100%"
                    variant="light"
                    color="orange"
                  >
                    <FaQuoteRight size={24} />
                  </ThemeIcon>

                  <Text
                    size={{ base: "md", sm: "lg", md: "xl" }}
                    fw={500}
                    lh={1.9}
                    style={{ fontStyle: "italic" }}
                  >
                    “Leadership is not about power — it is about creating
                    dignity, opportunity, and justice for communities that have
                    been unheard for generations.”
                  </Text>

                  <Text c="dimmed" lh={2} size={{ base: "sm", sm: "md" }}>
                    Dr. Vimal Kumar has dedicated his life to advocating for
                    marginalized communities and building movements that
                    challenge systemic inequality. Through grassroots
                    leadership, education, and policy advocacy, he continues to
                    inspire thousands of young changemakers across the world.
                  </Text>

                  <Group
                    component="a"
                    href="https://www.linkedin.com/in/dr-vimal-kumar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    mt="md"
                    gap="md"
                    wrap="nowrap"
                    style={{
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  >
                    <ThemeIcon
                      size={48}
                      radius="xl"
                      color="blue"
                      variant="light"
                    >
                      <FaLinkedin size={18} />
                    </ThemeIcon>

                    <Box>
                      <Text fw={700} c="dark">
                        Connect With Leadership
                      </Text>

                      <Text size="sm" c="dimmed">
                        Learn more about our mission
                      </Text>
                    </Box>
                  </Group>
                </Stack>
              </Paper>
            </motion.div>
          </Grid.Col>
        </Grid>

        {/* LEADERSHIP CARDS */}
        <SimpleGrid
          cols={{ base: 1, xs: 1, sm: 2, md: 3 }}
          spacing={{ base: "lg", sm: "xl" }}
          verticalSpacing="xl"
        >
          {leaderSectionLeadersData.map((leader, index) => (
            <motion.div
              key={leader.id || index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -7 }}
              style={{ height: "100%" }}
            >
              <Card
                radius={{ base: 20, sm: 26, md: 30 }}
                p={0}
                shadow="xl"
                style={{
                  overflow: "hidden",
                  background: "white",
                  border: "1px solid rgba(0,0,0,0.05)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* IMAGE - FULL IMAGE VISIBLE */}
                <Box
                  style={{
                    position: "relative",
                    width: "100%",
                    background: "#f1f5f9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    w="100%"
                    fit="contain"
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: "450px",
                      objectFit: "contain",
                      objectPosition: "center",
                    }}
                  />

                  {/* IMAGE GRADIENT */}
                  <Box
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.8) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* OVERLAY CONTENT */}
                  <Box
                    p={{ base: "md", sm: "lg" }}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      zIndex: 2,
                      color: "white",
                    }}
                  >
                    <Title
                      order={3}
                      fw={800}
                      style={{
                        fontSize: "clamp(18px, 2.5vw, 25px)",
                        lineHeight: 1.3,
                      }}
                    >
                      {leader.name}
                    </Title>

                    {/* OPTIONAL DESIG */}
                    {leader.desig && (
                      <Text
                        c="rgba(255,255,255,0.95)"
                        fw={700}
                        size="sm"
                        mt={5}
                      >
                        {leader.desig}
                      </Text>
                    )}

                    {/* DESIGNATION - SHOWN BELOW DESIG */}
                    {leader.designation && (
                      <Text
                        c="rgba(255,255,255,0.85)"
                        fw={500}
                        size="sm"
                        mt={4}
                      >
                        {leader.designation}
                      </Text>
                    )}
                  </Box>
                </Box>

                {/* CONTENT */}
                <Box
                  p={{ base: "md", sm: "xl" }}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Text c="dimmed" lh={1.9} size="sm">
                    {leader.description}
                  </Text>

                  {/* FOOTER */}
                  <Group justify="space-between" mt="xl">
                    <Badge color="orange" variant="light" radius="xl">
                      Leadership Team
                    </Badge>
                  </Group>
                </Box>
              </Card>
            </motion.div>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default LeaderSection;
