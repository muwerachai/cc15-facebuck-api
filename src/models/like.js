module.exports = (sequelize, DataTypes) => {
  const Like = sequelize.define("Like", {}, { underscored: true });
  Like.associate = (db) => {
    Like.belongsTo(db.User, {
      foreignkey: {
        name: "userId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });
    Like.belongsTo(db.Post, {
      foreignkey: {
        name: "postId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });
  };

  return Like;
};
