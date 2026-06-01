const Discord = require('discord.js');

manager.on('giveawayMemberAlreadyJoined', async (giveaway, member, interaction, manager, events) => {
    // Send an ephemeral reply offering the user to leave the giveaway.
    // The custom ID is set to 'leave-giveaway-' + giveaway.messageId
    // so that the manager automatically handles the click, removes them from the entrants list,
    // and emits the giveawayMemberLeft event.
    await interaction.reply({
        content: 'You have already joined this giveaway. Do you want to leave it?',
        ephemeral: true,
        components: [
            new Discord.ActionRowBuilder().addComponents(
                new Discord.ButtonBuilder()
                    .setCustomId('leave-giveaway-' + giveaway.messageId)
                    .setLabel('Leave Giveaway')
                    .setStyle(Discord.ButtonStyle.Danger)
            )
        ]
    });
});
