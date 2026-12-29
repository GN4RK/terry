const { SlashCommandBuilder } = require('discord.js');
const { forgetSteamId } = require('../../lib/forgetSteamId');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('forgetsteamid')
        .setDescription('Remove your saved Steam ID and Discord tag from Terry.'),

    async execute(interaction) {
        const removed = forgetSteamId(interaction.user.tag);
        await interaction.reply({
            content: removed
                ? 'Your Steam ID and Discord tag were removed from the lobby list.'
                : 'You have no saved Steam ID.',
            ephemeral: true,
        });
    },
};
