const {
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  EmbedBuilder,
  ChannelType,
  PermissionsBitField,
} = require("discord.js");
const ticketSetup = require("../../schema/ticketSchema");
const channelData = require("../../schema/ticketDetail");
const EMOJI = require("../../emoji");
require("dotenv").config();

module.exports = async (interaction) => {
  if (
    interaction.isStringSelectMenu() &&
    interaction.customId === "ticket_select_menu"
  ) {
    const selected = interaction.values[0];

    if (selected === "dungeon") {
      const modal = new ModalBuilder()
        .setCustomId("giveaway_claim")
        .setTitle("Dungeon Carry Ticket");

      const winnerIGN = new TextInputBuilder()
        .setCustomId("winner_ign")
        .setLabel("What's Your IGN:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const dungeonFloor = new TextInputBuilder()
        .setCustomId("dungeon_floor")
        .setLabel("Which Dungeon Floor:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const carryCount = new TextInputBuilder()
        .setCustomId("carry_count")
        .setLabel("How Many Carries Do You Want:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const tier = new TextInputBuilder()
        .setCustomId("tier")
        .setLabel("Which Tier (S or S+):")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const additionalNotes = new TextInputBuilder()
        .setCustomId("additional_notes")
        .setLabel("Any Additional Notes:")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(false);

      const firstActionRow = new ActionRowBuilder().addComponents(winnerIGN);
      const secondActionRow = new ActionRowBuilder().addComponents(dungeonFloor);
      const thirdActionRow = new ActionRowBuilder().addComponents(carryCount);
      const fourthActionRow = new ActionRowBuilder().addComponents(tier);
      const fifthActionRow = new ActionRowBuilder().addComponents(additionalNotes);

      modal.addComponents(
        firstActionRow,
        secondActionRow,
        thirdActionRow,
        fourthActionRow,
        fifthActionRow
      );

      try {
        await interaction.showModal(modal);
      } catch (error) {
        console.error("Error showing dungeon modal:", error);
      }
      return;
    }

    if (selected === "slayer") {
      const modal = new ModalBuilder()
        .setCustomId("appeal_modal")
        .setTitle("Slayer Carry");

      const ign = new TextInputBuilder()
        .setCustomId("ign")
        .setLabel("What's Your IGN:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const slayerType = new TextInputBuilder()
        .setCustomId("slayer_type")
        .setLabel("Which Slayer:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const tier = new TextInputBuilder()
        .setCustomId("tier")
        .setLabel("Which Tier:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const carryCount = new TextInputBuilder()
        .setCustomId("carry_count")
        .setLabel("How Many Carries:")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const additionalNotes = new TextInputBuilder()
        .setCustomId("additional_notes")
        .setLabel("Any Additional Notes:")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(false);

      const firstRow = new ActionRowBuilder().addComponents(ign);
      const secondRow = new ActionRowBuilder().addComponents(slayerType);
      const thirdRow = new ActionRowBuilder().addComponents(tier);
      const fourthRow = new ActionRowBuilder().addComponents(carryCount);
      const fifthRow = new ActionRowBuilder().addComponents(additionalNotes);

      modal.addComponents(firstRow, secondRow, thirdRow, fourthRow, fifthRow);

      try {
        await interaction.showModal(modal);
      } catch (error) {
        console.error("Error showing slayer modal:", error);
      }
      return;
    }

    if (selected === "other_ticket") {
      const modal = new ModalBuilder()
        .setCustomId("other_modal")
        .setTitle("Other Ticket");

      const otherType = new TextInputBuilder()
        .setCustomId("other_type")
        .setLabel("Ticket Topic: (Eg.Member Report,etc)")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const otherIssue = new TextInputBuilder()
        .setCustomId("other_issue")
        .setLabel("Explain Your Issue: ")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

      const firstRow = new ActionRowBuilder().addComponents(otherType);
      const secondRow = new ActionRowBuilder().addComponents(otherIssue);

      modal.addComponents(firstRow, secondRow);

      try {
        await interaction.showModal(modal);
      } catch (error) {
        console.error("Error showing other modal:", error);
      }
      return;
    }
  }
};