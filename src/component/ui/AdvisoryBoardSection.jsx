import React from "react";
import {
  Box,
  Container,
  Stack,
  Badge,
  Title,
  Text,
  SimpleGrid,
  Card,
  Image,
  Group,
  ActionIcon,
} from "@mantine/core";

import { motion } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa";

// import { advisoryBoardData } from "../../constants/advisoryBoardData";
import member1 from "../../assets/pages/Mritunjay.jpg";
import member2 from "../../assets/pages/Lakshmi_photo_small.jpg";
import member3 from "../../assets/pages/Arti_edt.jpg";
import member4 from "../../assets/pages/Gopal.jpg";
import member5 from "../../assets/pages/Purva.JPG";

const MotionCard = motion(Card);

export default function AdvisoryBoardSection() {
  const advisoryBoardData = [
    {
      id: 1,
      image: member1,
      name: "Mritunjay Kumar",
      designation: "Documentary photographer, filmmaker, visual artist",
      desc: "Mritunjay Kumar is a documentary photographer, filmmaker, visual artist and development communication practitioner working at the intersection of people, place and social change. His long-term practice explores migration, livelihoods, ecology, memory, rural transformation and development, often working with rural, Indigenous and marginalized communities.",
      linkedin: "https://linkedin.com",
    },
    {
      id: 2,
      image: member2,
      name: "Lakshmi",
      designation: "Tech, corporate, arts and social impact Advisor",
      desc: `Lakshmi Menon P has diverse experience, from tech, corporate, arts and social impact. She is
currently working in the waste management sector, focusing on intersections of climate,
livelihood and just/ethical labor practices. She is based in Bengaluru, and completed her
engineering in electronics and masters in climate change and sustainability.`,
      linkedin: "https://linkedin.com",
    },
    {
      id: 3,
      image: member3,
      name: "Arti",
      designation: "natural farming",
      desc: `Arti is exploring and learning natural farming in Pondicherry. She is a conscious consumer and wanted to protect the world 
      from harmful chemicals and pesticides in food. She is a passionate learner, ELT (English Language Teaching) `,
      linkedin: "https://linkedin.com",
    },
    {
      id: 4,
      image: member4,
      name: "Gopal",
      designation: "Director – Ecosystems & Partnerships for ASPIRe",
      desc: `Gopal Garg is currently the Director – Ecosystems & Partnerships for ASPIRe at Ashoka, a global accelerator supporting Ashoka Fellows to achieve systemic and exponential impact. He engages with Social Entrepreneurs to reimagine their missions using changemaking networks and open‑source approaches, moving beyond organizational growth and toward population‑level transformation.`,
      linkedin: "https://linkedin.com",
    },
    {
      id: 5,
      image: member5,
      name: "Purva",
      designation: "human rights and social impact practitioner, researcher, writer",
      desc: `Purva Gupta is a human rights and social impact practitioner, researcher, writer and facilitator with around 18 years of experience across civil society, international development and organizational leadership. She has worked across 30 countries with civil society`,
      linkedin: "https://linkedin.com",
    },
    
  ];

  return (
    <Box
      py={120}
      style={{
        background: "linear-gradient(180deg,#ffffff 0%,#f8fafc 100%)",
      }}
    >
      <Container size="xl">
        <Stack align="center" mb={70}>
          <Badge color="orange" size="lg" radius="xl" variant="light">
            Advisory Board
          </Badge>

          <Title
            ta="center"
            fw={900}
            style={{
              fontSize: "clamp(34px,5vw,58px)",
            }}
          >
            Advisors & Board Members
          </Title>

          <Text ta="center" maw={850} size="lg" c="dimmed" lh={1.8}>
            Our advisory board brings together distinguished leaders,
            researchers, educators, entrepreneurs, and social justice advocates
            who help guide the vision and strategic direction of IISJ.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
          {advisoryBoardData.map((member, index) => (
            <MotionCard
              key={member.id}
              radius={30}
              p={0}
              shadow="md"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              style={{
                overflow: "hidden",
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
                height: "100%",
              }}
            >
              {/* LARGE IMAGE */}

              <Box
                style={{
                  position: "relative",
                }}
              >
                <Image src={member.image} h={220} fit="cover" />

                {/* DESIGNATION BADGE */}

                <Badge
                  radius="xl"
                  color="orange"
                  size="md"
                  style={{
                    position: "absolute",
                    bottom: 15,
                    left: 15,
                    backdropFilter: "blur(10px)",
                  }}
                >
                  Advisory Board
                </Badge>
              </Box>

              {/* CONTENT */}

              <Box p="lg">
                <Title order={4} fw={800} lineClamp={2} mb={6}>
                  {member.name}
                </Title>

                <Text size="sm" fw={700} c="orange.6" lineClamp={2} mb="sm">
                  {member.designation}
                </Text>

                <Text size="sm" c="dimmed" lh={1.7} lineClamp={3}>
                  {member.desc}
                </Text>

                <Group justify="space-between" mt="lg">
                  <Text size="xs" fw={700} c="gray.6">
                  MSC / Avarna advisory board 
                  </Text>

                  <ActionIcon
                    component="a"
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    size={44}
                    radius="xl"
                    variant="gradient"
                    gradient={{
                      from: "blue",
                      to: "cyan",
                    }}
                  >
                    <FaLinkedinIn size={18} />
                  </ActionIcon>
                </Group>
              </Box>
            </MotionCard>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
