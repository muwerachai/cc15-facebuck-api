module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define(
    "Comment",
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true
        }
      }
    },
    { underscored: true }
  );

  Comment.associate = (db) => {
    Comment.belongsTo(db.User, {
      foreignkey: {
        name: "userId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });

    Comment.belongsTo(db.Post, {
      foreignkey: {
        name: "postId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });
  };
  return Comment;
};
